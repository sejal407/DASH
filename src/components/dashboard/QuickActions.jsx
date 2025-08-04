import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, UserPlus, FileText } from 'lucide-react';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: 'Create New Action',
      description: 'Set up a new with section',
      icon: Plus,
      color: 'blue',
      path: '/create-action'
    },
    {
      title: 'Add Volunteer',
      description: 'Assign volunteer to committees',
      icon: UserPlus,
      color: 'green',
      path: '/add-volunteer'
    },
    {
      title: 'View Report',
      description: 'Download registration report',
      icon: FileText,
      color: 'purple',
      path: '/view-report'
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700',
      green: 'bg-green-50 hover:bg-green-100 border-green-200 text-green-700',
      purple: 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700',
      orange: 'bg-orange-50 hover:bg-orange-100 border-orange-200 text-orange-700'
    };
    return colors[color];
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
      </div>
      
      <div className="p-6">
        <div className="space-y-3">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={() => navigate(action.path)}
              className={`w-full p-4 rounded-lg border transition-all text-left ${getColorClasses(action.color)}`}
            >
              <div className="flex items-center">
                <action.icon size={20} className="mr-3" />
                <div>
                  <h3 className="font-medium">{action.title}</h3>
                  <p className="text-sm opacity-75 mt-1">{action.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
