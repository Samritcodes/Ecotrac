import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getStats, getActivities, deleteActivity } from '../services/api';
import Sidebar from '../components/Sidebar';
import StatsCards from '../components/StatsCards';
import { WeeklyTrendChart, CategoryBreakdownChart } from '../components/Charts';
import ActivityFeed from '../components/ActivityFeed';
import LogActivityPage from './LogActivityPage';
import BadgesPage from './BadgesPage';
import LeaderboardPage from './LeaderboardPage';

export default function DashboardPage() {
  const { updateUser } = useAuth();
  const [tab, setTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);

  const refresh = useCallback(async () => {
    const [statsData, activitiesData] = await Promise.all([getStats(), getActivities(30)]);
    setStats(statsData);
    setActivities(activitiesData);
    updateUser({ points: statsData.points, streak: statsData.streak, badges: statsData.badges.map(b => b.id) });
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const handleDelete = async (id) => {
    await deleteActivity(id);
    refresh();
  };

  return (
    <div className="min-h-screen bg-[#f5f2ee]">
      <Sidebar tab={tab} setTab={setTab} />

      <main className="ml-64 p-8">
        {tab === 'dashboard' && (
          <>
            <div className="mb-6">
              <h1 className="font-extrabold text-3xl tracking-tight mb-1">Dashboard</h1>
              <p className="text-gray-500">Your environmental impact at a glance</p>
            </div>

            <StatsCards stats={stats} />

            <div className="grid lg:grid-cols-2 gap-4 mb-4">
              <WeeklyTrendChart daily={stats?.daily} />
              <CategoryBreakdownChart byCategory={stats?.byCategory} />
            </div>

            <ActivityFeed activities={activities} onDelete={handleDelete} />
          </>
        )}

        {tab === 'log' && <LogActivityPage onLogged={refresh} />}
        {tab === 'badges' && <BadgesPage stats={stats} />}
        {tab === 'leaderboard' && <LeaderboardPage />}
      </main>
    </div>
  );
}
