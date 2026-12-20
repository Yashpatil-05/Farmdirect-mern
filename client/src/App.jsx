import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import SummaryCards from './components/SummaryCards';
import IncomingOrders from './components/IncomingOrders';
import QuickAddHarvest from './components/QuickAddHarvest';
import ActiveHarvests from './components/ActiveHarvests';
import RestaurantDashboard from './components/RestaurantDashboard';
import AuthPage from './components/Authpage';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function readStoredUser() {
  try {
    const raw = localStorage.getItem('fd_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [user, setUser] = useState(() => readStoredUser());
  const [token, setToken] = useState(() => localStorage.getItem('fd_token') || '');
  const [activeTab, setActiveTab] = useState('overview');
  const [harvests, setHarvests] = useState([]);
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleLogout = () => {
    localStorage.removeItem('fd_token');
    localStorage.removeItem('fd_user');
    setToken('');
    setUser(null);
    setHarvests([]);
    setOrders([]);
  };

  const authHeaders = useMemo(() => {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    return headers;
  }, [token]);

  const loadData = async () => {
    try {
      const [hRes, oRes] = await Promise.all([fetch(`${API}/harvests`), fetch(`${API}/orders`)]);
      if (hRes.ok) setHarvests(await hRes.json());
      if (oRes.ok) setOrders(await oRes.json());
    } catch {
      notify('Backend server connect nahi ho raha');
    }
  };

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const handleAddHarvest = async (payload) => {
    const res = await fetch(`${API}/harvests`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.status === 401) {
      handleLogout();
      return;
    }
    if (res.ok) {
      setHarvests((prev) => [data, ...prev]);
      notify('Harvest live list ho gaya');
    } else {
      notify(data.message || 'Harvest not added');
    }
  };

  const handleDeleteHarvest = async (id) => {
    const res = await fetch(`${API}/harvests/${id}`, {
      method: 'DELETE',
      headers: authHeaders
    });
    if (res.status === 401) {
      handleLogout();
      return;
    }
    if (res.ok) {
      setHarvests((prev) => prev.filter((h) => h._id !== id));
      notify('Harvest listing removed');
    } else {
      notify('Not deleted');
    }
  };

  const handleOrderStatus = async (id, status) => {
    const res = await fetch(`${API}/orders/${id}/status`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({ status })
    });
    if (res.status === 401) {
      handleLogout();
      return;
    }
    if (res.ok) {
      const updated = await res.json();
      setOrders((prev) => prev.map((o) => (o._id === id ? updated : o)));
      notify(`Order marked as ${status.replaceAll('_', ' ')}`);
    }
  };

  const handlePlaceOrder = async (payload) => {
    const res = await fetch(`${API}/orders`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.status === 401) {
      handleLogout();
      return;
    }
    if (res.ok) {
      await loadData();
      notify('Bulk order placed ho gaya and stock updated');
    } else {
      notify(data.message || 'Order place nahi ho paya');
    }
  };

  const stats = useMemo(() => {
    const acceptedOrDone = orders.filter((o) => o.status !== 'PENDING');
    const todaysSales = acceptedOrDone.reduce((sum, o) => sum + o.quantityKg * o.ratePerKg, 0);
    const pendingPayouts = orders
      .filter((o) => o.status === 'ACCEPTED' || o.status === 'READY_FOR_DISPATCH')
      .reduce((sum, o) => sum + o.quantityKg * o.ratePerKg, 0);
    const totalStockKg = harvests.reduce((sum, h) => sum + h.stockKg, 0);
    return {
      todaysSales,
      pendingPayouts,
      activeCount: harvests.length,
      totalStockKg,
      pendingCount: orders.filter((o) => o.status === 'PENDING').length
    };
  }, [harvests, orders]);

  if (!user) {
    return (
      <AuthPage
        onAuthSuccess={(loggedInUser) => {
          setToken(localStorage.getItem('fd_token') || '');
          setUser(loggedInUser);
        }}
      />
    );
  }

  const isFarmer = user.role === 'farmer';

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pendingCount={stats.pendingCount}
      />

      <main className="flex-1 p-6 max-w-7xl mx-auto">
        <header className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {isFarmer ? 'Farmer Dashboard' : 'Restaurant Dashboard'}
            </h1>
            <p className="text-sm text-slate-500">
              {user.orgName} · {user.name}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-full bg-green-100 text-green-800 text-xs font-semibold">
              ● Live · Nashik Hub
            </span>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Logout
            </button>
          </div>
        </header>

        {toast && (
          <div className="mb-4 px-4 py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium">
            {toast}
          </div>
        )}

        {isFarmer ? (
          <>
            {activeTab === 'overview' && (
              <SummaryCards
                todaysSales={stats.todaysSales}
                pendingPayouts={stats.pendingPayouts}
                activeCount={stats.activeCount}
                totalStockKg={stats.totalStockKg}
              />
            )}

            {activeTab === 'add-harvest' && (
              <div className="max-w-lg">
                <QuickAddHarvest onCreated={handleAddHarvest} />
              </div>
            )}

            {activeTab === 'orders' && (
              <IncomingOrders orders={orders} onStatusChange={handleOrderStatus} />
            )}

            {activeTab === 'payouts' && (
              <SummaryCards
                todaysSales={stats.todaysSales}
                pendingPayouts={stats.pendingPayouts}
                activeCount={stats.activeCount}
                totalStockKg={stats.totalStockKg}
              />
            )}

            {activeTab === 'settings' && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2 max-w-lg">
                <h2 className="text-lg font-bold text-slate-900">Account Settings</h2>
                <p className="text-sm text-slate-700">Name: {user.name}</p>
                <p className="text-sm text-slate-700">Email: {user.email}</p>
                <p className="text-sm text-slate-700">Organization: {user.orgName}</p>
                <p className="text-sm text-slate-700 capitalize">Role: {user.role}</p>
              </div>
            )}
          </>
        ) : (
          <>
            {activeTab === 'overview' && (
              <RestaurantDashboard
                user={user}
                harvests={harvests}
                orders={orders}
                onPlaceOrder={handlePlaceOrder}
              />
            )}

            {activeTab === 'orders' && (
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-4">My Orders</h2>
                {orders.length === 0 ? (
                  <p className="text-sm text-slate-500">No orders placed yet.</p>
                ) : (
                  <div className="space-y-3">
                    {orders.map((o) => (
                      <div
                        key={o._id}
                        className="flex flex-wrap items-center justify-between gap-2 border border-slate-200 rounded-lg p-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {o.vegetableName} · {o.quantityKg} kg
                          </p>
                          <p className="text-xs text-slate-500">
                            {o.restaurantName} · ₹{o.ratePerKg}/kg · Total ₹{o.quantityKg * o.ratePerKg}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                          {o.status.replaceAll('_', ' ')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2 max-w-lg">
                <h2 className="text-lg font-bold text-slate-900">Account Settings</h2>
                <p className="text-sm text-slate-700">Name: {user.name}</p>
                <p className="text-sm text-slate-700">Email: {user.email}</p>
                <p className="text-sm text-slate-700">Organization: {user.orgName}</p>
                <p className="text-sm text-slate-700 capitalize">Role: {user.role}</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}