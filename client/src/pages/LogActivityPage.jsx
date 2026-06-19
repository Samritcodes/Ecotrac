import { useState } from 'react';
import { ACTIVITY_OPTIONS, logActivity } from '../services/api';
import { Car, Utensils, Zap, ShoppingBag, Sparkles } from 'lucide-react';

const CATEGORIES = [
  { id: 'transport', label: 'Transport', icon: Car, color: 'blue' },
  { id: 'food', label: 'Food', icon: Utensils, color: 'orange' },
  { id: 'energy', label: 'Energy', icon: Zap, color: 'yellow' },
  { id: 'shopping', label: 'Shopping', icon: ShoppingBag, color: 'red' },
];

const COLOR_CLASSES = {
  blue: 'border-blue-500 bg-blue-50 text-blue-600',
  orange: 'border-orange-500 bg-orange-50 text-orange-600',
  yellow: 'border-yellow-500 bg-yellow-50 text-yellow-600',
  red: 'border-red-500 bg-red-50 text-red-600',
};

export default function LogActivityPage({ onLogged }) {
  const [category, setCategory] = useState('transport');
  const [type, setType] = useState(ACTIVITY_OPTIONS.transport[0].value);
  const [quantity, setQuantity] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const options = ACTIVITY_OPTIONS[category];
  const selectedOption = options.find(o => o.value === type) || options[0];

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setType(ACTIVITY_OPTIONS[cat][0].value);
  };

  const submit = async () => {
    if (!quantity || Number(quantity) <= 0) { setError('Enter a valid quantity'); return; }
    setError(''); setLoading(true); setResult(null);
    try {
      const data = await logActivity({
        category, type, quantity: Number(quantity), unit: selectedOption.unit, note
      });
      setResult(data);
      setQuantity(''); setNote('');
      onLogged?.(data);
    } catch (e) {
      setError(e.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="font-extrabold text-3xl tracking-tight mb-1">Log Activity</h1>
        <p className="text-gray-500">Track your daily carbon footprint and earn points</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-5">
        {/* Category selector */}
        <div>
          <label className="block text-sm font-semibold mb-2">Category</label>
          <div className="grid grid-cols-4 gap-2">
            {CATEGORIES.map(cat => {
              const Icon = cat.icon;
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 transition-all ${
                    active ? COLOR_CLASSES[cat.color] : 'border-gray-100 text-gray-400 hover:border-gray-200'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-xs font-semibold">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Type selector */}
        <div>
          <label className="block text-sm font-semibold mb-2">Activity Type</label>
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-green-500 bg-white appearance-none"
          >
            {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Quantity <span className="text-gray-400 font-normal">({selectedOption.unit})</span>
          </label>
          <input
            type="number" min="0" step="0.1"
            value={quantity} onChange={e => setQuantity(e.target.value)}
            placeholder={`e.g. ${selectedOption.unit === 'meals' ? '1' : '10'}`}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-green-500"
          />
        </div>

        {/* Note */}
        <div>
          <label className="block text-sm font-semibold mb-2">Note <span className="text-gray-400 font-normal">(optional)</span></label>
          <input
            type="text" value={note} onChange={e => setNote(e.target.value)}
            placeholder="e.g. Commute to work"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-green-500"
          />
        </div>

        {error && <div className="bg-red-50 text-red-600 px-4 py-2.5 rounded-xl text-sm text-center">{error}</div>}

        <button
          onClick={submit} disabled={loading}
          className="w-full py-3.5 bg-green-600 text-white rounded-full font-bold text-sm hover:bg-green-700 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:translate-y-0"
        >
          {loading ? 'Logging...' : 'Log Activity'}
        </button>
      </div>

      {result && (
        <div className="mt-4 bg-green-50 border border-green-200 rounded-2xl p-5 animate-[fadeIn_0.3s_ease]">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-green-600" size={18} />
            <span className="font-bold text-green-700">Activity logged!</span>
          </div>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">{result.activity.carbonKg}kg CO₂</span> recorded ·
            <span className="font-semibold text-green-600"> +{result.pointsEarned} points</span> earned
          </p>
          {result.newBadges?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {result.newBadges.map(b => (
                <div key={b.id} className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm">
                  <span>{b.icon}</span> New badge: {b.name}!
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
