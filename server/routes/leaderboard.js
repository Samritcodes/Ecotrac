const express = require('express');
const User = require('../models/User');
const Activity = require('../models/Activity');
const auth = require('../middleware/auth');
const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('name points streak badges').sort({ points: -1 }).limit(10);
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    weekStart.setHours(0, 0, 0, 0);

    const leaderboard = await Promise.all(users.map(async (u, i) => {
      const weekActs = await Activity.find({ user: u._id, date: { $gte: weekStart } });
      const weekCarbon = weekActs.reduce((sum, a) => sum + a.carbonKg, 0);
      return {
        rank: i + 1,
        name: u.name,
        points: u.points,
        streak: u.streak,
        weekCarbon: parseFloat(weekCarbon.toFixed(2)),
        badgeCount: u.badges.length,
        isYou: u._id.toString() === req.userId
      };
    }));

    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
