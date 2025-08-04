import React, { useState, useEffect } from "react";
import {
  Plus,
  Pencil,
  Trash,
  Search,
  Filter,
  FileDown,
} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const defaultEvents = [
  {
    id: 1,
    name: "Tech Conference",
    date: "2025-08-01",
    location: "Mumbai",
    type: "Conference",
  },
  {
    id: 2,
    name: "Workshop on AI",
    date: "2025-08-10",
    location: "Delhi",
    type: "Workshop",
  },
];

const RolePages2 = () => {
  const [events, setEvents] = useState(defaultEvents);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [eventData, setEventData] = useState({
    id: null,
    name: "",
    date: "",
    location: "",
    type: "Conference",
  });

  const handleInputChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { name, date, location, type } = eventData;

    if (!name || !date || !location || !type) {
      toast.error("All fields are required.");
      return;
    }

    if (isEditing) {
      setEvents((prev) =>
        prev.map((ev) => (ev.id === eventData.id ? eventData : ev))
      );
      toast.success("Event updated successfully.");
    } else {
      setEvents((prev) => [...prev, { ...eventData, id: Date.now() }]);
      toast.success("Event added successfully.");
    }

    setEventData({ id: null, name: "", date: "", location: "", type: "Conference" });
    setIsEditing(false);
    setModalOpen(false);
  };

  const handleEdit = (event) => {
    setEventData(event);
    setIsEditing(true);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    toast.success("Event deleted.");
  };

  const filteredEvents = events.filter((event) => {
    const matchSearch =
      event.name.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    const matchType = filterType === "All" || event.type === filterType;

    return matchSearch && matchType;
  });

  const exportCSV = () => {
    const parser = new Parser();
    const csv = parser.parse(events);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.setAttribute("href", url);
    link.setAttribute("download", "events.csv");
    link.click();
  };

  return (
    <div className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search events..."
            className="border px-3 py-1 rounded w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="border px-3 py-1 rounded"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Conference">Conference</option>
            <option value="Workshop">Workshop</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button
            className="bg-blue-600 text-white px-4 py-1 rounded flex items-center gap-1"
            onClick={() => setModalOpen(true)}
          >
            <Plus size={16} /> Add Event
          </button>
          {/* <button
            className="bg-green-600 text-white px-4 py-1 rounded flex items-center gap-1"
            onClick={exportCSV}
          >
            <FileDown size={16} /> Export CSV
          </button> */}
        </div>
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Location</th>
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEvents.length ? (
              filteredEvents.map((event) => (
                <tr key={event.id} className="border-t">
                  <td className="p-2">{event.name}</td>
                  <td className="p-2">{event.date}</td>
                  <td className="p-2">{event.location}</td>
                  <td className="p-2">{event.type}</td>
                  <td className="p-2 flex gap-2">
                    <button
                      onClick={() => handleEdit(event)}
                      className="text-blue-600"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="text-red-600"
                    >
                      <Trash size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="p-2 text-center" colSpan={5}>
                  No events found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-10">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-lg font-semibold mb-4">
              {isEditing ? "Edit Event" : "Add Event"}
            </h2>
            <div className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder="Event Name"
                value={eventData.name}
                onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded"
              />
              <input
                type="date"
                name="date"
                value={eventData.date}
                onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded"
              />
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={eventData.location}
                onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded"
              />
              <select
                name="type"
                value={eventData.type}
                onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="Conference">Conference</option>
                <option value="Workshop">Workshop</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => {
                  setModalOpen(false);
                  setEventData({ id: null, name: "", date: "", location: "", type: "Conference" });
                  setIsEditing(false);
                }}
                className="px-4 py-1 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="bg-blue-600 text-white px-4 py-1 rounded"
              >
                {isEditing ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export default RolePages2;
