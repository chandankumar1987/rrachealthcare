import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Calendar,
  FileText,
  Mail,
  Trello,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Pill,
  Stethoscope,
  Activity,
  ClipboardList,
  Bell,
  Search,
 
 MessageCircle

} from 'lucide-react';
import { ChatBubbleBottomCenterIcon } from '@heroicons/react/16/solid';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const mainNavigation = [
    { name: 'Dashboard', icon: <Home size={20} />, path: '/dashboard' },
    { name: 'E-commerce', icon: <ShoppingCart size={20} />, path: '/ecommerce' },
    { name: 'CRM', icon: <Users size={20} />, path: '/crm' },
    { name: 'Analytics', icon: <BarChart3 size={20} />, path: '/analytics' },
    { name: 'HRM', icon: <Users size={20} />, path: '/hrm' },
    { name: 'Time Tracker', icon: <Calendar size={20} />, path: '/time-tracker' },
  ];

  const healthcareNavigation = [
    { name: 'Pharmacy', icon: <Pill size={20} />, path: '/pharmacy' },
    { name: 'Patients', icon: <Stethoscope size={20} />, path: '/patients' },
    { name: 'Appointments', icon: <Calendar size={20} />, path: '/appointments' },
    { name: 'Medical Records', icon: <ClipboardList size={20} />, path: '/medical-records' },
    { name: 'Inventory', icon: <Activity size={20} />, path: '/inventoryDashboard' },
  ];

  const appsNavigation = [
     { name: 'E-mail', icon: <Mail size={20} />, path: '/Email', newTab: true }, // 👈 added newTab
    { name: 'Chat', icon: <MessageCircle size={20} />, path: '/kanban' },
    { name: 'Invoice', icon: <FileText size={20} />, path: '/invoice' },
    { name: 'E-mail', icon: <Mail size={20} />, path: '/email' },
    { name: 'Events', icon: <Calendar size={20} />, path: '/events' },
    { name: 'Kanban', icon: <Trello size={20} />, path: '/kanban' },
    


  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className={`flex flex-col bg-gray-900 text-white transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'}`}>
      {/* Logo Section */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center">
              <Pill size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold">RRAC Healthcare</span>
          </div>
        )}
        {isCollapsed && (
          <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center mx-auto">
            <Pill size={20} className="text-white" />
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 rounded-md hover:bg-gray-800 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto py-4">
        {/* Main Navigation */}
        <div className="mb-6">
          {!isCollapsed && (
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Main
            </p>
          )}
          <ul className="space-y-1">
            {mainNavigation.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center px-4 py-3 text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {!isCollapsed && <span className="ml-3">{item.name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Healthcare Navigation */}
        <div className="mb-6">
          {!isCollapsed && (
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Healthcare
            </p>
          )}
          <ul className="space-y-1">
            {healthcareNavigation.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center px-4 py-3 text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {!isCollapsed && <span className="ml-3">{item.name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Apps Navigation */}
        <div className="mb-6">
          {!isCollapsed && (
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Apps
            </p>
          )}
          <ul className="space-y-1">
            {appsNavigation.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center px-4 py-3 text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {!isCollapsed && <span className="ml-3">{item.name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 p-4">
        {/* Support */}
        <Link
          to="/support"
          className="flex items-center px-2 py-2 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white rounded-md transition-colors"
        >
          <HelpCircle size={18} />
          {!isCollapsed && <span className="ml-3">Help & Support</span>}
        </Link>

        {/* Settings */}
        <Link
          to="/settings"
          className="flex items-center px-2 py-2 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white rounded-md transition-colors mt-1"
        >
          <Settings size={18} />
          {!isCollapsed && <span className="ml-3">Settings</span>}
        </Link>

        {/* Logout */}
        <button className="flex items-center w-full px-2 py-2 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white rounded-md transition-colors mt-1">
          <LogOut size={18} />
          {!isCollapsed && <span className="ml-3">Logout</span>}
        </button>

        {/* User Profile */}
        {!isCollapsed && (
          <div className="mt-4 pt-4 border-t border-gray-800">
            <div className="flex items-center">
              <img
                className="h-8 w-8 rounded-full"
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="Admin User"
              />
              <div className="ml-3">
                <p className="text-sm font-medium text-white">Admin User</p>
                <p className="text-xs font-medium text-gray-400">RRAC Healthcare</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Sidebar;