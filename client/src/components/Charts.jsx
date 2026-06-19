import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale,
  Tooltip, Filler, ArcElement, Legend
} from 'chart.js';

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Filler, ArcElement, Legend);

const CATEGORY_COLORS = {
  transport: '#2563eb',
  food: '#ea580c',
  energy: '#ca8a04',
  shopping: '#dc2626',
};

export function WeeklyTrendChart({ daily }) {
  if (!daily) return null;

  const data = {
    labels: daily.map(d => new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' })),
    datasets: [{
      label: 'CO₂ (kg)',
      data: daily.map(d => d.total),
      borderColor: '#16a34a',
      backgroundColor: 'rgba(34,197,94,0.08)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#16a34a',
      pointRadius: 4,
      pointHoverRadius: 6,
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: '#f3f4f6' }, ticks: { font: { size: 11 } } },
      x: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <h3 className="font-extrabold text-lg tracking-tight mb-4">Weekly Trend</h3>
      <div className="h-48">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export function CategoryBreakdownChart({ byCategory }) {
  if (!byCategory) return null;

  const labels = Object.keys(byCategory).map(k => k.charAt(0).toUpperCase() + k.slice(1));
  const values = Object.values(byCategory).map(v => parseFloat(v.toFixed(2)));
  const total = values.reduce((a, b) => a + b, 0);

  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: Object.keys(byCategory).map(k => CATEGORY_COLORS[k]),
      borderWidth: 0,
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: { legend: { display: false } }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <h3 className="font-extrabold text-lg tracking-tight mb-4">By Category</h3>
      {total === 0 ? (
        <div className="text-center py-8 text-gray-400 text-sm">No activities logged this week</div>
      ) : (
        <>
          <div className="h-40 relative">
            <Doughnut data={data} options={options} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-extrabold text-xl">{total.toFixed(1)}</div>
              <div className="text-xs text-gray-400">kg CO₂</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {labels.map((label, i) => (
              <div key={label} className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: Object.values(CATEGORY_COLORS)[i] }} />
                <span className="text-gray-600">{label}</span>
                <span className="font-semibold ml-auto">{values[i]}kg</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
