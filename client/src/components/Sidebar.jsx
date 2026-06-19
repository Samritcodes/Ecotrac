import { Leaf, LayoutDashboard, PlusCircle, Trophy, Award, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ tab, setTab }) {
  const { user, logoutUser } = useAuth();

  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'log', label: 'Log Activity', icon: PlusCircle },
    { id: 'badges', label: 'Badges', icon: Award },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  ];

  return (
    <aside className="fixed top-0 left-0 bottom-0 w-64 bg-white border-r border-gray-100 p-6 flex flex-col overflow-y-auto">
      <div className="flex items-center gap-2.5 mb-8">
        <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center">
          <Leaf className="text-green-600" size={18} />
        </div>
        <span className="font-extrabold text-lg tracking-tight">EcoTrack</span>
      </div>

      <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 mt-2">Menu</div>
      <nav className="space-y-1">
        {items.map(item => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active ? 'bg-green-50 text-green-600 font-semibold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto bg-gray-50 rounded-xl p-4">
        <div className="font-bold text-sm mb-0.5">{user?.name}</div>
        <div className="text-green-600 text-sm font-semibold">{user?.points || 0} points</div>
        <button
          onClick={logoutUser}
          className="w-full mt-3 py-2 border border-gray-200 rounded-xl text-xs font-semibold text-gray-500 hover:border-red-300 hover:text-red-500 transition-colors flex items-center justify-center gap-1.5"
        >
          <LogOut size={13} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
