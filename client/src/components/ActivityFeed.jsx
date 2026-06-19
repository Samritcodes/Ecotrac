import { Trash2, Car, Utensils, Zap, ShoppingBag } from 'lucide-react';

const CATEGORY_ICONS = { transport: Car, food: Utensils, energy: Zap, shopping: ShoppingBag };
const CATEGORY_COLORS = {
  transport: 'bg-blue-50 text-blue-600',
  food: 'bg-orange-50 text-orange-600',
  energy: 'bg-yellow-50 text-yellow-600',
  shopping: 'bg-red-50 text-red-600',
};

const formatType = (type) => type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export default function ActivityFeed({ activities, onDelete }) {
  if (!activities) return null;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <h3 className="font-extrabold text-lg tracking-tight mb-4">Recent Activity</h3>
      {activities.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          <div className="text-3xl mb-2">🌱</div>
          <p className="text-sm">No activities yet. Log your first one!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {activities.slice(0, 10).map(a => {
            const Icon = CATEGORY_ICONS[a.category] || Car;
            return (
              <div key={a._id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${CATEGORY_COLORS[a.category]}`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{formatType(a.type)}</div>
                  <div className="text-xs text-gray-500">
                    {a.quantity} {a.unit} · {new Date(a.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    {' '}· <span className="text-green-600 font-semibold">+{a.pointsEarned}pts</span>
                  </div>
                </div>
                <div className="font-extrabold text-base flex-shrink-0">{a.carbonKg}<span className="text-xs ml-0.5">kg</span></div>
                <button
                  onClick={() => onDelete(a._id)}
                  className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors flex-shrink-0"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
