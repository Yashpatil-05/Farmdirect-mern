import { useState } from 'react';

export default function IncomingOrders({ orders, onStatusChange }) {
  const [tab, setTab] = useState('PENDING');

  const filtered = orders.filter((o) => {
    if (tab === 'PENDING') return o.status === 'PENDING';
    if (tab === 'READY') return o.status === 'ACCEPTED' || o.status === 'READY_FOR_DISPATCH';
    return o.status === 'COMPLETED';
  });

  const pendingCount = orders.filter((o) => o.status === 'PENDING').length;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-base font-bold text-slate-900">Incoming Orders</h2>
        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg text-xs font-medium">
          <button
            onClick={() => setTab('PENDING')}
            className={`px-3 py-1.5 rounded-md ${tab === 'PENDING' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
          >
            Pending ({pendingCount})
          </button>
          <button
            onClick={() => setTab('READY')}
            className={`px-3 py-1.5 rounded-md ${tab === 'READY' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
          >
            Ready for Pickup
          </button>
          <button
            onClick={() => setTab('COMPLETED')}
            className={`px-3 py-1.5 rounded-md ${tab === 'COMPLETED' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((order) => {
          const total = order.quantityKg * order.ratePerKg;
          return (
            <div key={order._id} className="border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {order.vegetableName} ({order.grade})
                    </h3>
                    <p className="text-xs text-slate-500">{order.restaurantName}</p>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                    Cut-off: {order.cutoffLabel}
                  </span>
                </div>
                <p className="text-sm text-slate-700 mt-2">
                  {order.quantityKg} kg · ₹{order.ratePerKg}/kg ·{' '}
                  <strong className="text-slate-900">Total: ₹{total.toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <div className="flex gap-2">
                {order.status === 'PENDING' && (
                  <button
                    onClick={() => onStatusChange(order._id, 'ACCEPTED')}
                    className="flex-1 py-2 rounded-lg text-sm font-semibold bg-green-600 text-white hover:bg-green-700"
                  >
                    Accept
                  </button>
                )}
                {(order.status === 'PENDING' || order.status === 'ACCEPTED') && (
                  <button
                    onClick={() => onStatusChange(order._id, 'READY_FOR_DISPATCH')}
                    className="flex-1 py-2 rounded-lg text-sm font-semibold bg-emerald-500 text-white hover:bg-emerald-600"
                  >
                    Ready to Dispatch
                  </button>
                )}
                {order.status === 'READY_FOR_DISPATCH' && (
                  <button
                    onClick={() => onStatusChange(order._id, 'COMPLETED')}
                    className="flex-1 py-2 rounded-lg text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-sm text-slate-500 col-span-full py-6 text-center">No orders in this tab.</p>
        )}
      </div>
    </div>
  );
}
