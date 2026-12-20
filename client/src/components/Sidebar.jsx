import {
  LayoutGrid,
  PlusCircle,
  ShoppingCart,
  Wallet,
  Settings,
  Sprout,
  Store
} from 'lucide-react';

export default function Sidebar({ user, activeTab, setActiveTab, pendingCount }) {
  const isFarmer = user?.role === 'farmer';

  const navItems = isFarmer
    ? [
        { id: 'overview', label: 'Overview', icon: LayoutGrid },
        { id: 'add-harvest', label: 'Add Harvest', icon: PlusCircle },
        { id: 'orders', label: 'Incoming Orders', icon: ShoppingCart, badge: pendingCount },
        { id: 'payouts', label: 'Payouts', icon: Wallet },
        { id: 'settings', label: 'Settings', icon: Settings }
      ]
    : [
        { id: 'overview', label: 'Marketplace', icon: Store },
        { id: 'orders', label: 'My Orders', icon: ShoppingCart },
        { id: 'settings', label: 'Settings', icon: Settings }
      ];

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-slate-200 p-4 flex flex-col gap-6 min-h-screen">
      <div className="flex items-center gap-2.5 px-1">
        <div className="w-9 h-9 rounded-lg bg-green-600 text-white flex items-center justify-center">
          <Sprout className="w-5 h-5" />
        </div>
        <span className="text-lg font-bold text-slate-900">FarmDirect</span>
      </div>

      <div className="rounded-xl border border-slate-200 p-3 bg-slate-50">
        <p className="text-sm font-semibold text-slate-900">{user?.name || 'User'}</p>
        <p className="text-xs text-slate-500">{user?.orgName || 'FarmDirect'}</p>
      </div>

      <nav className="flex flex-col gap-1">
        {navItems.map(({ id, label, icon: Icon, badge }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                active
                  ? 'bg-green-50 text-green-700'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="w-4 h-4" />
                {label}
              </span>
              {badge > 0 && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-green-600 text-white">
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}