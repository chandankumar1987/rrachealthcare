import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  Package, 
  Settings, 
  Bell, 
  Search, 
  Home, 
  FileText, 
  Shield,
  Calendar,
  TrendingUp,
  DollarSign,
  Activity,
  PieChart
} from 'lucide-react';
import Sidebar from '../../components/Admin/Sidebar';
import Header from '../../components/Admin/Header';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState('dashboard');

  // Sample data for charts and stats
  const statsData = [
    { title: 'Total Revenue', value: '$42,892', change: '+12%', icon: <DollarSign size={20} />, color: 'bg-green-500' },
    { title: 'Total Orders', value: '1,254', change: '+8%', icon: <Package size={20} />, color: 'bg-blue-500' },
    { title: 'New Customers', value: '324', change: '+5%', icon: <Users size={20} />, color: 'bg-purple-500' },
    { title: 'Inventory Items', value: '1,892', change: '-2%', icon: <Activity size={20} />, color: 'bg-orange-500' }
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'John Smith', date: '12 Nov 2023', amount: '$245.99', status: 'Delivered' },
    { id: '#ORD-002', customer: 'Sarah Johnson', date: '11 Nov 2023', amount: '$425.50', status: 'Processing' },
    { id: '#ORD-003', customer: 'Robert Davis', date: '10 Nov 2023', amount: '$189.99', status: 'Delivered' },
    { id: '#ORD-004', customer: 'Emily Wilson', date: '09 Nov 2023', amount: '$512.00', status: 'Shipped' },
    { id: '#ORD-005', customer: 'Michael Brown', date: '08 Nov 2023', amount: '$321.75', status: 'Processing' }
  ];

  const navigationItems = [
    { name: 'Dashboard', icon: <Home size={20} />, key: 'dashboard' },
    { name: 'Products', icon: <Package size={20} />, key: 'products' },
    { name: 'Orders', icon: <FileText size={20} />, key: 'orders' },
    { name: 'Customers', icon: <Users size={20} />, key: 'customers' },
    { name: 'Analytics', icon: <BarChart3 size={20} />, key: 'analytics' },
    { name: 'Calendar', icon: <Calendar size={20} />, key: 'calendar' },
    { name: 'Reports', icon: <TrendingUp size={20} />, key: 'reports' },
  ];

  const statusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'bg-green-100 text-green-800';
      case 'Processing': return 'bg-yellow-100 text-yellow-800';
      case 'Shipped': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Function to handle page changes
  const handlePageChange = (pageKey) => {
    setActivePage(pageKey);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        navigationItems={navigationItems}
        activePage={activePage}
        onPageChange={handlePageChange}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <Header 
          activePage={activePage}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Dashboard Content */}
        <main className="p-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <p className={`text-xs mt-1 ${stat.change.includes('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.color} text-white`}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts and Data Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Sales Chart */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Revenue Overview</h3>
                <button className="text-sm text-blue-600 hover:text-blue-800">View Report</button>
              </div>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <BarChart3 size={48} className="text-gray-400" />
                <span className="ml-2 text-gray-500">Sales chart visualization</span>
              </div>
            </div>

            {/* Inventory Summary */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Inventory Summary</h3>
                <button className="text-sm text-blue-600 hover:text-blue-800">View All</button>
              </div>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <PieChart size={48} className="text-gray-400" />
                <span className="ml-2 text-gray-500">Inventory chart visualization</span>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Recent Orders</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.customer}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.amount}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                        <button className="text-red-600 hover:text-red-900">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 bg-gray-50">
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">View all orders →</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;