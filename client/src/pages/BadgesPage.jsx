export default function BadgesPage({ stats }) {
  if (!stats) return null;
  const earnedIds = new Set(stats.badges.map(b => b.id));

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="font-extrabold text-3xl tracking-tight mb-1">Badges</h1>
        <p className="text-gray-500">{stats.badges.length} of {stats.allBadges.length} unlocked</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.allBadges.map(badge => {
            const earned = earnedIds.has(badge.id);
            return (
              <div
                key={badge.id}
                className={`flex flex-col items-center text-center gap-2 p-4 rounded-2xl transition-all ${
                  earned ? 'bg-green-50 hover:scale-105' : 'bg-gray-50 opacity-40 grayscale'
                }`}
              >
                <div className="text-3xl">{badge.icon}</div>
                <div className="font-bold text-sm">{badge.name}</div>
                <div className="text-xs text-gray-500">{badge.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
