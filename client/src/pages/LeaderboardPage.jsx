import { useEffect, useState } from 'react';
import { getLeaderboard } from '../services/api';
import { Trophy, Flame, Award } from 'lucide-react';

const MEDAL = ['🥇', '🥈', '🥉'];

export default function LeaderboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLeaderboard().then(setData).finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="font-extrabold text-3xl tracking-tight mb-1">Leaderboard</h1>
        <p className="text-gray-500">Top eco-warriors this season</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
        {loading ? (
          <div className="text-center py-10 text-gray-400 text-sm">Loading...</div>
        ) : !data?.length ? (
          <div className="text-center py-10 text-gray-400 text-sm">No data yet</div>
        ) : (
          <div className="space-y-2">
            {data.map(u => (
              <div
                key={u.rank}
                className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                  u.isYou ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                }`}
              >
                <div className="w-8 text-center font-extrabold text-lg">
                  {u.rank <= 3 ? MEDAL[u.rank - 1] : u.rank}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-sm flex items-center gap-2">
                    {u.name}
                    {u.isYou && <span className="text-green-600 text-xs font-bold">You</span>}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                    <span className="flex items-center gap-1"><Flame size={12} className="text-orange-500" />{u.streak} day streak</span>
                    <span className="flex items-center gap-1"><Award size={12} />{u.badgeCount} badges</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 font-extrabold text-green-600">
                  <Trophy size={15} />
                  {u.points}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
