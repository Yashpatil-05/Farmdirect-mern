export default function SummaryCards({ todaysSales, pendingPayouts, activeCount, totalStockKg }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <p className="text-xs font-medium text-slate-500">Today&apos;s Sales</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">₹{todaysSales.toLocaleString('en-IN')}</p>
        <p className="text-xs text-green-600 mt-2">Direct orders value</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <p className="text-xs font-medium text-slate-500">Pending Payouts</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">₹{pendingPayouts.toLocaleString('en-IN')}</p>
        <p className="text-xs text-slate-500 mt-2">Scheduled next morning</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-slate-500">Active Listings</p>
          <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">
            Market Open
          </span>
        </div>
        <p className="text-2xl font-bold text-slate-900 mt-1">{activeCount} Crops Live</p>
        <p className="text-xs text-slate-500 mt-2">{totalStockKg} kg total stock</p>
      </div>
    </div>
  );
}
