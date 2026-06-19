const express = require('express');
const Activity = require('../models/Activity');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

const EMISSION_FACTORS = Activity.EMISSION_FACTORS;

router.use(auth);

const BADGES = {
  first_log:  { id: 'first_log',  name: 'First Step',   desc: 'Logged your first activity', icon: '🌱' },
  streak_3:   { id: 'streak_3',   name: 'On a Roll',    desc: '3-day streak', icon: '🔥' },
  streak_7:   { id: 'streak_7',   name: 'Week Warrior', desc: '7-day streak', icon: '⚡' },
  streak_30:  { id: 'streak_30',  name: 'Eco Champion', desc: '30-day streak', icon: '🏆' },
  points_100: { id: 'points_100', name: 'Century',      desc: 'Earned 100 points', icon: '💯' },
  points_500: { id: 'points_500', name: 'Eco Warrior',  desc: 'Earned 500 points', icon: '🌍' },
  cyclist:    { id: 'cyclist',    name: 'Cyclist',      desc: 'Logged 5 bicycle trips', icon: '🚴' },
  vegan_week: { id: 'vegan_week', name: 'Plant Power',  desc: 'Logged 7 vegan meals', icon: '🥗' },
};

const calculatePoints = (carbonKg) => {
  if (carbonKg === 0) return 20;
  if (carbonKg < 1) return 15;
  if (carbonKg < 5) return 10;
  if (carbonKg < 10) return 5;
  return 2;
};

const checkAndAwardBadges = async (user, activities) => {
  const newBadges = [];
  const existing = new Set(user.badges);

  if (!existing.has('first_log') && activities.length > 0) newBadges.push('first_log');
  if (!existing.has('streak_3') && user.streak >= 3) newBadges.push('streak_3');
  if (!existing.has('streak_7') && user.streak >= 7) newBadges.push('streak_7');
  if (!existing.has('streak_30') && user.streak >= 30) newBadges.push('streak_30');
  if (!existing.has('points_100') && user.points >= 100) newBadges.push('points_100');
  if (!existing.has('points_500') && user.points >= 500) newBadges.push('points_500');

  const cycleTrips = activities.filter(a => a.type === 'bicycle').length;
  if (!existing.has('cyclist') && cycleTrips >= 5) newBadges.push('cyclist');

  const veganMeals = activities.filter(a => a.type === 'vegan').length;
  if (!existing.has('vegan_week') && veganMeals >= 7) newBadges.push('vegan_week');

  if (newBadges.length > 0) {
    user.badges = [...user.badges, ...newBadges];
    await user.save();
  }
  return newBadges;
};

// Log activity
router.post('/', async (req, res) => {
  try {
    const { category, type, quantity, unit, note } = req.body;
    if (!category || !type || quantity == null || !unit)
      return res.status(400).json({ message: 'Missing fields' });

    const factor = EMISSION_FACTORS[type] ?? 0;
    const carbonKg = parseFloat((factor * Number(quantity)).toFixed(3));
    const pointsEarned = calculatePoints(carbonKg);

    const activity = new Activity({ user: req.userId, category, type, quantity, unit, carbonKg, note, pointsEarned });
    await activity.save();

    const user = await User.findById(req.userId);
    user.points += pointsEarned;

    const today = new Date(); today.setHours(0, 0, 0, 0);
    const lastLog = user.lastLogDate ? new Date(user.lastLogDate) : null;
    if (lastLog) {
      lastLog.setHours(0, 0, 0, 0);
      const diff = (today - lastLog) / (1000 * 60 * 60 * 24);
      if (diff === 1) user.streak += 1;
      else if (diff > 1) user.streak = 1;
    } else {
      user.streak = 1;
    }
    user.lastLogDate = new Date();
    await user.save();

    const allActivities = await Activity.find({ user: req.userId });
    const newBadges = await checkAndAwardBadges(user, allActivities);

    res.status(201).json({ activity, pointsEarned, newBadges: newBadges.map(b => BADGES[b]) });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get activities
router.get('/', async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const since = new Date();
    since.setDate(since.getDate() - days);
    const activities = await Activity.find({ user: req.userId, date: { $gte: since } }).sort({ date: -1 });
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Stats
router.get('/stats', async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const now = new Date();

    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);

    const weekActivities = await Activity.find({ user: req.userId, date: { $gte: weekStart } });
    const weekTotal = weekActivities.reduce((sum, a) => sum + a.carbonKg, 0);

    const byCategory = { transport: 0, food: 0, energy: 0, shopping: 0 };
    weekActivities.forEach(a => { byCategory[a.category] = (byCategory[a.category] || 0) + a.carbonKg; });

    const daily = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i); d.setHours(0, 0, 0, 0);
      const next = new Date(d); next.setDate(next.getDate() + 1);
      const acts = await Activity.find({ user: req.userId, date: { $gte: d, $lt: next } });
      const total = acts.reduce((sum, a) => sum + a.carbonKg, 0);
      daily.push({ date: d.toISOString().split('T')[0], total: parseFloat(total.toFixed(2)) });
    }

    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthActivities = await Activity.find({ user: req.userId, date: { $gte: monthStart } });
    const monthTotal = monthActivities.reduce((sum, a) => sum + a.carbonKg, 0);

    res.json({
      weekTotal: parseFloat(weekTotal.toFixed(2)),
      monthTotal: parseFloat(monthTotal.toFixed(2)),
      byCategory,
      daily,
      points: user.points,
      streak: user.streak,
      badges: user.badges.map(b => BADGES[b]).filter(Boolean),
      allBadges: Object.values(BADGES),
      weeklyGoal: user.weeklyGoal,
      goalProgress: Math.min(100, Math.round((weekTotal / user.weeklyGoal) * 100))
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Delete activity
router.delete('/:id', async (req, res) => {
  try {
    const activity = await Activity.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!activity) return res.status(404).json({ message: 'Not found' });
    const user = await User.findById(req.userId);
    user.points = Math.max(0, user.points - activity.pointsEarned);
    await user.save();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
