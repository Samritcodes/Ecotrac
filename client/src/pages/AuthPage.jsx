import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { login, register } from '../services/api';
import { Leaf, Sprout } from 'lucide-react';

export default function AuthPage() {
  const { loginUser } = useAuth();
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const submit = async () => {
    setError(''); setLoading(true);
    try {
      const data = tab === 'login'
        ? await login(form.email, form.password)
        : await register(form.name, form.email, form.password);
      loginUser(data.token, data.user);
    } catch (e) {
      setError(e.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  const handleKey = (e) => e.key === 'Enter' && submit();

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#f5f2ee]">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden bg-gradient-to-br from-green-600 via-green-700 to-green-900">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-white/5 rounded-full" />
        <div className="absolute -bottom-24 -left-16 w-80 h-80 bg-white/5 rounded-full" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Leaf className="text-white" size={20} />
          </div>
          <span className="text-white font-extrabold text-xl tracking-tight">EcoTrack</span>
        </div>

        <div className="relative z-10">
          <h1 className="text-white font-extrabold text-5xl leading-tight tracking-tight mb-4">
            Track your<br />planet footprint.
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-md">
            Log daily activities, earn points for eco-friendly choices, and build streaks that make a real difference.
          </p>
        </div>

        <div className="relative z-10 flex gap-10">
          <div>
            <div className="text-white font-extrabold text-3xl">2.3t</div>
            <div className="text-white/60 text-sm">Avg CO₂ saved</div>
          </div>
          <div>
            <div className="text-white font-extrabold text-3xl">47k</div>
            <div className="text-white/60 text-sm">Active users</div>
          </div>
          <div>
            <div className="text-white font-extrabold text-3xl">12M</div>
            <div className="text-white/60 text-sm">Activities logged</div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Sprout className="text-green-600" size={20} />
            </div>
            <span className="font-extrabold text-xl tracking-tight">EcoTrack</span>
          </div>

          <h2 className="font-extrabold text-3xl tracking-tight mb-1">
            {tab === 'login' ? 'Welcome back' : 'Get started'}
          </h2>
          <p className="text-gray-500 mb-8">
            {tab === 'login' ? 'Sign in to your account' : 'Create your free account'}
          </p>

          <div className="flex bg-gray-100 rounded-full p-1 mb-6">
            {['login', 'register'].map(t => (
              <button
                key={t}
                onClick={() => { setTab(t); setError(''); }}
                className={`flex-1 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  tab === t ? 'bg-white shadow text-gray-900' : 'text-gray-500'
                }`}
              >
                {t === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {tab === 'register' && (
              <div>
                <label className="block text-sm font-semibold mb-1.5">Full Name</label>
                <input
                  value={form.name} onChange={update('name')} onKeyDown={handleKey}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-green-500 transition-colors bg-white"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold mb-1.5">Email</label>
              <input
                type="email" value={form.email} onChange={update('email')} onKeyDown={handleKey}
                placeholder="you@email.com"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-green-500 transition-colors bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Password</label>
              <input
                type="password" value={form.password} onChange={update('password')} onKeyDown={handleKey}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-green-500 transition-colors bg-white"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-2.5 rounded-xl text-sm text-center">
                {error}
              </div>
            )}

            <button
              onClick={submit} disabled={loading}
              className="w-full py-3.5 bg-gray-900 text-white rounded-full font-bold text-sm hover:bg-gray-800 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:translate-y-0"
            >
              {loading ? 'Please wait...' : tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
