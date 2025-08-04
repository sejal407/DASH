import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  Calendar, 
  UserCheck, 
  QrCode, 
  Shield,
  LogIn,
  Building,
  UserPlus
} from 'lucide-react';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    {
      to: '/login',
      id: 'login',
      label: 'Sign In',
      icon: LogIn,
      category: null
    },
       {
      to: '/register',
      id: 'register',
      label: 'Registeration',
      icon: UserPlus,
      category: null
    },
      {
      to: '/dashboard',
      id: 'dashboard',
      label: 'Dashboard',
      icon: BarChart3,
      category: null
    },
    {
      to: '/users',
      id: 'manage-users',
      label: 'Manage Users',
      icon: Users,
      category: 'USER MANAGEMENT'
    },
    {
      to: '/events',
      id: 'event',
      label: 'Event',
      icon: Calendar,
      category: 'EVENT MANAGEMENT'
    },
    {
      to: '/volunteers',
      id: 'view-volunteer',
      label: 'View Volunteer',
      icon: UserCheck,
      category: 'VOLUNTEER MANAGEMENT'
    },
    {
      to: '/scan',
      id: 'start-scanning',
      label: 'Start Scanning',
      icon: QrCode,
      category: 'SCAN'
    },
    {
      to: '/roles',
      id: 'role-permission',
      label: 'Role and Permission',
      icon: Shield,
      category: 'Masters'
    },
{
  to: '/roles2',
  id: 'role-permissions',
  label: 'Organization',
  icon: Building, 
  category: 'Masters'
},

    {
      to: '/qr-generator',
      id: 'view-qr',
      label: 'View QR',
      icon: QrCode,
      category: null
    }
  ];

  const categories = ['USER MANAGEMENT', 'EVENT MANAGEMENT', 'VOLUNTEER MANAGEMENT', 'SCAN', 'Masters'];

  const getCategoryItems = (category) => {
    return menuItems.filter(item => item.category === category);
  };

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 h-screen">
      <div className="p-4">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Event Management</h1>
        
        <nav className="space-y-1">
          {/* Items with no category like Dashboard, QR Generator */}
          {getCategoryItems(null).map(item => (
            <NavLink
              key={item.id}
              to={item.to}
              onClick={() => setActiveSection(item.id)}
              className={({ isActive }) =>
                `w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </NavLink>
          ))}

          {/* Categorized section-wise items */}
          {categories.map(category => (
            <div key={category} className="pt-4">
              <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                {category}
              </h3>
              {getCategoryItems(category).map(item => (
                <NavLink
                  key={item.id}
                  to={item.to}
                  onClick={() => setActiveSection(item.id)}
                  className={({ isActive }) =>
                    `w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
