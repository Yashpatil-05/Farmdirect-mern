import { useMemo, useState } from 'react';

export default function RestaurantDashboard({ user, harvests = [], orders = [], onPlaceOrder }) {
  const [restaurantName, setRestaurantName] = useState(user?.orgName || '');
  const [category, setCategory] = useState('ALL');
  const [grade, setGrade] = useState('ALL');
  const [quantities, setQuantities] = useState({});
  const [submittingId, setSubmittingId] = useState('');

  const categories = useMemo(() => {
    const set = new Set(harvests.map((h) => h.category).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [harvests]);

  const filteredHarvests = useMemo(() => {
    return harvests.filter((h) => {
      const catOk = category === 'ALL' || h.category === category;
      const gradeOk = grade === 'ALL' || h.grade === grade;
      return catOk && gradeOk;
    });
  }, [harvests, category, grade]);

  const getQty = (harvest) => {
    const raw = quantities[harvest._id];
    if (raw !== undefined) return raw;
    return String(harvest.minOrderKg || 10);
  };

  const handleOrder = async (harvest) => {
    const qty = Number(getQty(harvest));
    const buyerName = (restaurantName || user?.orgName || '').trim();
    if (!buyerName) return;
    if (!qty || qty < harvest.minOrderKg || qty > harvest.stockKg) return;

    setSubmittingId(harvest._id);
    try {
      await onPlaceOrder({
        restaurantName: buyerName,
        harvestId: harvest._id,
        quantityKg: qty
      });
    } finally {
      setSubmittingId('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Restaurant Name</label>
          <input
            type="text"
            value={restaurantName}
            onChange={(e) => setRestaurantName(e.target.value)}
            placeholder="Enter restaurant name"
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'ALL' ? 'All Categories' : c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Grade</label>
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="ALL">All Grades</option>
            <option value="Grade A">Grade A</option>
            <option value="Grade B">Grade B</option>
          </select>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-3">
          Live Farm Harvests ({filteredHarvests.length})
        </h2>

        {filteredHarvests.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">
            No harvests available for the selected filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredHarvests.map((h) => {
              const qtyVal = getQty(h);
              const qtyNum = Number(qtyVal) || 0;
              const estTotal = qtyNum * (h.ratePerKg || 0);
              const disabled =
                h.stockKg <= 0 ||
                qtyNum < (h.minOrderKg || 1) ||
                qtyNum > h.stockKg ||
                submittingId === h._id;

              return (
                <div
                  key={h._id}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-slate-900">{h.vegetableName}</h3>
                        <p className="text-xs text-slate-500">
                          {h.category} · {h.hub || 'Nashik Hub'}
                        </p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold border border-green-200">
                        {h.grade}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between pt-1">
                      <span className="text-xl font-bold text-slate-900">₹{h.ratePerKg}/kg</span>
                      <span className="text-xs font-medium text-slate-600">Stock: {h.stockKg} kg</span>
                    </div>

                    <div className="flex items-center justify-between text-xs bg-amber-50 text-amber-800 px-3 py-1.5 rounded-lg">
                      <span>MOQ: {h.minOrderKg} kg</span>
                      <span>Cut-off: {h.cutoffTime || '18:00'}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <label className="text-xs font-medium text-slate-600">Order Qty (kg)</label>
                      <input
                        type="number"
                        min={h.minOrderKg || 1}
                        max={h.stockKg}
                        value={qtyVal}
                        onChange={(e) =>
                          setQuantities((prev) => ({ ...prev, [h._id]: e.target.value }))
                        }
                        className="w-24 border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm text-right"
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Estimated Total</span>
                      <span className="font-bold text-slate-900">₹{estTotal}</span>
                    </div>

                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => handleOrder(h)}
                      className="w-full py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50"
                    >
                      {h.stockKg <= 0
                        ? 'Sold Out'
                        : submittingId === h._id
                          ? 'Placing Order...'
                          : 'Place Bulk Order'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <h2 className="text-base font-bold text-slate-900 mb-3">Recent Orders ({orders.length})</h2>
        {orders.length === 0 ? (
          <p className="text-xs text-slate-500">No orders yet.</p>
        ) : (
          <div className="space-y-2">
            {orders.slice(0, 5).map((o) => (
              <div
                key={o._id}
                className="flex flex-wrap items-center justify-between gap-2 text-sm border border-slate-100 rounded-lg px-3 py-2"
              >
                <span>
                  {o.vegetableName} · {o.quantityKg} kg ({o.restaurantName})
                </span>
                <span className="text-xs font-semibold text-slate-700">
                  {o.status.replaceAll('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}