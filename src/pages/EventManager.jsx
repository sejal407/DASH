import React, { useState } from "react";
import { Plus, Calendar, Clock, MapPin, X } from "lucide-react";

const defaultEvents = [
  {
    id: 1,
    name: "Tech Conference",
    date: "2025-08-01",
    startTime: "10:00",
    endTime: "14:00",
    location: "Mumbai",
    sections: ["Registration", "Lunch", "Dinner", "Certificates"],
    registered: 120,
    status: "Upcoming",
  },
];

const EventManager = () => {
  const [events, setEvents] = useState(defaultEvents); 
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    startTime: "",
    endTime: "",
    location: "",
    sections: [],
    status: "Upcoming",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "sections") {
      setFormData({
        ...formData,
        sections: value.split(",").map((s) => s.trim()),
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEvent = {
      ...formData,
      id: Date.now(),
      registered: 0,
    };
    setEvents([...events, newEvent]);
    setShowModal(false);
    setFormData({
      name: "",
      date: "",
      startTime: "",
      endTime: "",
      location: "",
      sections: ["Registration", "Lunch", "Dinner", "Certificates"],
      status: "Upcoming",
    });
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Event Manager</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          <Plus className="mr-2" /> Create Event
        </button>
      </div>

      {/* Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((event) => (
          <div key={event.id} className="bg-white p-4 rounded shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {event.name}
                </h3>
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    event.status === "Active"
                      ? "bg-green-100 text-green-800"
                      : event.status === "Completed"
                      ? "bg-gray-200 text-gray-700"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {event.status}
                </span>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">
                  {event.registered}
                </p>
                <p className="text-sm text-gray-600">Registered</p>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>
                  {event.startTime} - {event.endTime}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{event.location}</span>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-medium text-gray-900 mb-2">Sections</h4>
              <div className="flex flex-wrap gap-2">
                {(event.sections || []).map((section, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                  >
                    {section}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 rounded-md text-sm font-medium">
                View Details
              </button>
              <button className="flex-1 bg-green-50 hover:bg-green-100 text-green-700 py-2 rounded-md text-sm font-medium">
                Download Report
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded p-6 w-full max-w-md relative"
          >
            <button
              onClick={() => setShowModal(false)}
              type="button"
              className="absolute top-2 right-2 text-gray-600"
            >
              <X />
            </button>
            <h3 className="text-xl font-semibold mb-4">Create New Event</h3>

            <input
              type="text"
              name="name"
              placeholder="Event Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
            />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
            />
            <input
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
            />
            <input
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
            />
            <input
              type="text"
              name="sections"
              placeholder="Sections (comma separated)"
              value={formData.sections.join(", ")}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
            />
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
            >
              <option value="Upcoming">Upcoming</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
            </select>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Save Event
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default EventManager;
