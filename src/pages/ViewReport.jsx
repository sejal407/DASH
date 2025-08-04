import React, { useState } from 'react';
import { FileText, Download, Filter, Calendar, TrendingUp, Users, Award } from 'lucide-react';

const ViewReport = () => {
  const [reportType, setReportType] = useState('overview');
  const [dateRange, setDateRange] = useState('month');

  const reports = [
    {
      id: 1,
      title: 'Monthly Activity Report',
      type: 'activity',
      date: '2024-01-31',
      status: 'ready',
      size: '2.3 MB'
    },
    {
      id: 2,
      title: 'Volunteer Performance Report',
      type: 'volunteer',
      date: '2024-01-30',
      status: 'ready',
      size: '1.8 MB'
    },
    {
      id: 3,
      title: 'Event Analytics Report',
      type: 'event',
      date: '2024-01-29',
      status: 'generating',
      size: 'Pending'
    }
  ];

  const stats = [
    { label: 'Total Events', value: 45, change: '+12%', icon: Calendar },
    { label: 'Active Volunteers', value: 234, change: '+8%', icon: Users },
    { label: 'Completion Rate', value: '92%', change: '+3%', icon: Award },
    { label: 'Growth Rate', value: '15%', change: '+5%', icon: TrendingUp }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">View Reports</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
          <Download size={20} className="mr-2" />
          Export All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <p className="text-sm text-green-600 font-medium mt-1">{stat.change}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <stat.icon size={24} className="text-blue-600" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Report Dashboard</h2>
            <div className="flex gap-3">
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="overview">Overview</option>
                <option value="volunteer">Volunteer Reports</option>
                <option value="event">Event Reports</option>
                <option value="activity">Activity Reports</option>
              </select>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg mr-4">
                    <FileText size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{report.title}</h3>
                    <p className="text-sm text-gray-500">Generated on {report.date} • {report.size}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    report.status === 'ready' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {report.status}
                  </span>
                  {report.status === 'ready' && (
                    <button className="text-blue-600 hover:text-blue-900 flex items-center text-sm font-medium">
                      <Download size={16} className="mr-1" />
                      Download
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Report Generator</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Volunteer Activity</option>
                <option>Event Statistics</option>
                <option>Performance Metrics</option>
                <option>Financial Summary</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input type="date" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input type="date" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
              Generate Report
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Scheduled Reports</h3>
          <div className="space-y-3">
            {[
              { name: 'Weekly Summary', next: 'Monday 9:00 AM', active: true },
              { name: 'Monthly Analytics', next: '1st of Month', active: true },
              { name: 'Quarterly Review', next: 'April 1st', active: false }
            ].map((schedule, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{schedule.name}</p>
                  <p className="text-sm text-gray-500">Next: {schedule.next}</p>
                </div>
                <span className={`w-3 h-3 rounded-full ${schedule.active ? 'bg-green-500' : 'bg-gray-300'}`}></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewReport;
