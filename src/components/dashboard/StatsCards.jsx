import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, UserCheck, Building2, TrendingUp } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

const StatsCards = () => {
  const navigate = useNavigate();

  const [users] = useLocalStorage('users', []);
  const [volunteers] = useLocalStorage('volunteers', []);
  const [events] = useLocalStorage('events', []);

  const activeVolunteers = volunteers.filter(v => v.status === 'Active').length;
  const activeEvents = events.filter(e => e.status === 'active').length;
  const totalPersons = users.length + volunteers.length;

  const uniqueSections = [...new Set(volunteers.map(v => v.section).filter(Boolean))];
  const totalSections = uniqueSections.length;

  const stats = [
    {
      title: 'Total Persons',
      value: totalPersons.toString(),
      change: '+12%',
      changeType: 'increase',
      icon: Users,
      color: 'blue',
      onClick: () => navigate('/users')
    },
    {
      title: 'Total Volunteers',
      value: activeVolunteers.toString(),
      change: '+8%',
      changeType: 'increase',
      icon: UserCheck,
      color: 'green',
      onClick: () => navigate('/volunteers')
    },
    {
      title: 'Total Sections',
      value: totalSections.toString(),
      change: '+2',
      changeType: 'increase',
      icon: Building2,
      color: 'purple',
      onClick: () => navigate('/volunteers')
    },
    {
      title: 'Active Events',
      value: activeEvents.toString(),
      change: '+3',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'orange',
      onClick: () => navigate('/events')
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600 border-blue-200',
      green: 'bg-green-50 text-green-600 border-green-200',
      purple: 'bg-purple-50 text-purple-600 border-purple-200',
      orange: 'bg-orange-50 text-orange-600 border-orange-200'
    };
    return colors[color];
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          onClick={stat.onClick}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:scale-105 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors">
                {stat.title}
              </p>
              <p className="text-3xl font-bold text-gray-900 mt-2 group-hover:text-blue-600 transition-colors">
                {stat.value}
              </p>
              <div className="flex items-center mt-2">
                <span className={`text-sm font-medium ${stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">from last month</span>
              </div>
            </div>
            <div className={`p-3 rounded-lg border ${getColorClasses(stat.color)} group-hover:scale-110 transition-transform`}>
              <stat.icon size={24} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
