'use client';

import { useState, useEffect } from 'react';

interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalCustomers: number;
  recentOrders: any[];
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalCustomers: 0,
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for now - replace with actual API calls
    const mockStats: DashboardStats = {
      totalOrders: 156,
      totalRevenue: 12450.50,
      totalProducts: 48,
      totalCustomers: 234,
      recentOrders: [
        {
          id: '1',
          customerName: 'Sarah Johnson',
          total: 89.99,
          status: 'CONFIRMED',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          customerName: 'Mike Chen',
          total: 64.99,
          status: 'PROCESSING',
          createdAt: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: '3',
          customerName: 'Emily Davis',
          total: 125.50,
          status: 'PENDING',
          createdAt: new Date(Date.now() - 7200000).toISOString()
        }
      ]
    };

    setTimeout(() => {
      setStats(mockStats);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">🌸 Floral Fortune Admin</h1>
            <div className="flex items-center space-x-4">
              <button className="text-gray-500 hover:text-gray-700">🔔</button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  A
                </div>
                <span className="text-gray-700">Admin</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="mt-8">
            <a href="#" className="block px-4 py-3 text-pink-600 bg-pink-50 border-r-4 border-pink-600">
              📊 Dashboard
            </a>
            <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              📦 Products
            </a>
            <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              🛒 Orders
            </a>
            <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              👥 Customers
            </a>
            <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              📝 Categories
            </a>
            <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              ⭐ Reviews
            </a>
            <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              📈 Analytics
            </a>
            <a href="#" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              ⚙️ Settings
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
            <p className="text-gray-600 mt-2">Welcome back! Here's an overview of your flower shop.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalOrders}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  📦
                </div>
              </div>
              <div className="mt-4">
                <span className="text-sm text-green-600">↑ 12% from last month</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Revenue</p>
                  <p className="text-3xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  💰
                </div>
              </div>
              <div className="mt-4">
                <span className="text-sm text-green-600">↑ 8% from last month</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Products</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalProducts}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  🌹
                </div>
              </div>
              <div className="mt-4">
                <span className="text-sm text-gray-600">3 low in stock</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Customers</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalCustomers}</p>
                </div>
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                  👥
                </div>
              </div>
              <div className="mt-4">
                <span className="text-sm text-green-600">↑ 23 new this month</span>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Order ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {stats.recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        #{order.id.padStart(4, '0')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {order.customerName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          order.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                          order.status === 'PROCESSING' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-pink-600 hover:text-pink-900 mr-3">View</button>
                        <button className="text-gray-600 hover:text-gray-900">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-gray-200">
              <button className="text-pink-600 hover:text-pink-900 font-medium">
                View all orders →
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
