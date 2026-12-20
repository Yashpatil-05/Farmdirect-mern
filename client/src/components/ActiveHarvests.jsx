export default function ActiveHarvests({ harvests, onDelete }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 mt-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-slate-900">Active Harvest Listings</h2>
        <span className="text-xs font-medium text-slate-500">{harvests.length} live</span>
      </div>

      {harvests.length === 0 ? (
        <p className="text-sm text-slate-500 py-4 text-center">
          No crops listed yet. Use Quick Add Harvest to list your first crop.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {harvests.map((item) => (
            <div
              key={item._id}
              className="border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {item.vegetableName} ({item.grade})
                    </h3>
                    <p className="text-xs text-slate-500">{item.category} · {item.hub}</p>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-green-50 text-green-700 border border-green-200">
                    {item.status}
                  </span>
                </div>
                <p className="text-sm text-slate-700 mt-2">
                  Stock: <strong className="text-slate-900">{item.stockKg} kg</strong> · Rate:{' '}
                  <strong className="text-slate-900">₹{item.ratePerKg}/kg</strong>
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Min Order: {item.minOrderKg} kg · Cut-off: {item.cutoffTime}
                </p>
              </div>

              <button
                onClick={() => onDelete(item._id)}
                className="w-full py-1.5 rounded-lg text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50"
              >
                Remove Listing
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}