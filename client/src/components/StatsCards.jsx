import { Cloud, Flame, Trophy, Target } from 'lucide-react';

export default function StatsCards({ stats }) {
  if (!stats) return null;

  const goalPct = stats.goalProgress || 0;
  const goalColor = goalPct < 70 ? 'bg-green-500' : goalPct < 100 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:-translate-y-0.5 transition-transform">
        <Cloud className="text-green-600 mb-3" size={24} />
        <div className="font-extrabold text-3xl tracking-tight text-green-600">{stats.weekTotal}<span className="text-base ml-1">kg</span></div>
        <div className="text-sm text-gray-500 font-medium">This week's CO₂</div>
        <div className="h-1.5 bg-gray-100 rounded-full mt-3 overflow-hidden">
          <div className={`h-full rounded-full transition-all ${goalColor}`} style={{ width: `${goalPct}%` }} />
        </div>
        <div className="text-xs text-gray-400 mt-1">{goalPct}% of {stats.weeklyGoal}kg goal</div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:-translate-y-0.5 transition-transform">
        <Flame className="text-orange-500 mb-3" size={24} />
        <div className="font-extrabold text-3xl tracking-tight text-orange-500">{stats.streak}</div>
        <div className="text-sm text-gray-500 font-medium">Day streak</div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:-translate-y-0.5 transition-transform">
        <Trophy className="text-blue-600 mb-3" size={24} />
        <div className="font-extrabold text-3xl tracking-tight text-blue-600">{stats.points}</div>
        <div className="text-sm text-gray-500 font-medium">Total points</div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:-translate-y-0.5 transition-transform">
        <Target className="text-gray-700 mb-3" size={24} />
        <div className="font-extrabold text-3xl tracking-tight">{stats.monthTotal}<span className="text-base ml-1">kg</span></div>
        <div className="text-sm text-gray-500 font-medium">This month's CO₂</div>
      </div>
    </div>
  );
}
