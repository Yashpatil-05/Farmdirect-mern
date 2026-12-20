import { useState } from 'react';

const CROPS = [
  'Tomatoes',
  'Red Onions',
  'Fresh Spinach (Palak)',
  'Potatoes',
  'Green Chilies',
  'Coriander'
];

export default function QuickAddHarvest({ onCreated }) {
  const [vegetableName, setVegetableName] = useState(CROPS[0]);
  const [category, setCategory] = useState('Daily Staples');
  const [stockKg, setStockKg] = useState('150');
  const [minOrderKg, setMinOrderKg] = useState('10');
  const [ratePerKg, setRatePerKg] = useState('28');
  const [grade, setGrade] = useState('Grade A');
  const [cutoffTime, setCutoffTime] = useState('18:00');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onCreated({
        vegetableName,
        category,
        stockKg: Number(stockKg),
        minOrderKg: Number(minOrderKg),
        ratePerKg: Number(ratePerKg),
        grade,
        cutoffTime
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
      <div>
        <h2 className="text-base font-bold text-slate-900">Quick Add Harvest</h2>
        <p className="text-xs text-slate-500">List fresh stock directly to restaurants</p>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Vegetable Name</label>
        <select
          value={vegetableName}
          onChange={(e) => setVegetableName(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
        >
          {CROPS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="Daily Staples">Daily Staples</option>
            <option value="Leafy">Leafy</option>
            <option value="Root">Root</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Min Order (kg)</label>
          <input
            type="number"
            min="1"
            value={minOrderKg}
            onChange={(e) => setMinOrderKg(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Stock Available (kg)</label>
          <input
            type="number"
            min="1"
            value={stockKg}
            onChange={(e) => setStockKg(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Rate per kg (₹)</label>
          <input
            type="number"
            min="1"
            value={ratePerKg}
            onChange={(e) => setRatePerKg(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Grade</label>
        <div className="grid grid-cols-2 gap-2">
          {['Grade A', 'Grade B'].map((g) => (
            <button
              type="button"
              key={g}
              onClick={() => setGrade(g)}
              className={`py-2 rounded-lg text-xs font-semibold border ${
                grade === g
                  ? 'border-green-600 bg-green-50 text-green-700'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              {g === 'Grade A' ? 'Grade A (Premium)' : 'Grade B (Standard)'}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Harvest Cut-off Time</label>
        <input
          type="time"
          value={cutoffTime}
          onChange={(e) => setCutoffTime(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="w-full py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-60"
      >
        {saving ? 'Listing...' : 'List Harvest to Restaurants'}
      </button>
    </form>
  );
}
