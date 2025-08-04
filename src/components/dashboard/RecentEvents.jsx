import React, { useEffect } from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

const RecentEvents = () => {
  const [events, setEvents] = useLocalStorage('events', []);

  // Auto-seed sample data if empty
  useEffect(() => {
    if (events.length === 0) {
      const sampleEvents = [
        {
          id: 1,
          title: "Tech Meetup 2025",
          description: "An event for developers to discuss the future of tech.",
          date: "2025-07-25",
          location: "Mumbai",
          status: "completed",
          attendees: 120,
        },
        {
          id: 2,
          title: "AI & ML Conference",
          description: "Exploring the latest in Artificial Intelligence.",
          date: "2025-08-02",
          location: "Bangalore",
          status: "active",
          attendees: 250,
        },
      
      ];
      setEvents(sampleEvents);
    }
  }, [events, setEvents]);

  const recentEvents = events
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'upcoming':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Recent Events</h2>
        <p className="text-gray-600 mt-1">Current and upcoming events</p>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {recentEvents.length > 0 ? (
            recentEvents.map((event) => (
              <div
                key={event.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{event.description}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                      event.status
                    )}`}
                  >
                    {event.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-2" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-2" />
                    {event.location}
                  </div>
                  <div className="flex items-center">
                    <Users size={16} className="mr-2" />
                    {event.attendees} attendees
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Calendar size={48} className="mx-auto mb-4 text-gray-300" />
              <p>No events found</p>
              <p className="text-sm mt-1">Create your first event to see it here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecentEvents;
