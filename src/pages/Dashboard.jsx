import React from 'react';
import StatsCards from '../components/dashboard/StatsCards';
import RecentEvents from '../components/dashboard/RecentEvents';
import QuickActions from '../components/dashboard/QuickActions';

const Dashboard= () => {
  return (

  <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Dashboard</p>
      </div>


      <StatsCards/>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
    
        <RecentEvents/>
        <QuickActions/>


      </div>
    </div>
  );
};


export default Dashboard;