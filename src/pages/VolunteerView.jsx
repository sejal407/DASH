

import React, { useState } from 'react';
import { Plus, Search, Users, X } from 'lucide-react';

const defaultVolunteers = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    committee: 'Registration',
    section: 'Registration Desk',
    status: 'Active',
    scanned: 45,
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    committee: 'Food Service',
    section: 'Lunch',
    status: 'Active',
    scanned: 67,
  },
  {
    id: 3,
    name: 'Carol Davis',
    email: 'carol@example.com',
    committee: 'Certificates',
    section: 'Certificate Distribution',
    status: 'Inactive',
    scanned: 23,
  },
];

const VolunteerView = () => {
  const [volunteers, setVolunteers] = useState(defaultVolunteers);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    committee: '',
    section: '',
    status: 'Upcoming',
    scanned: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newVolunteer = {
      ...formData,
      id: Date.now(),
      scanned: Number(formData.scanned),
    };
    setVolunteers([...volunteers, newVolunteer]);
    setShowModal(false);
    setFormData({
      name: '',
      email: '',
      committee: '',
      section: '',
      status: 'Upcoming',
      scanned: '',
    });
  };

  const filteredVolunteers = volunteers.filter((vol) =>
    vol.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const committees = [
    {
      name: 'Registration',
      volunteers: 25,
      sections: ['Registration Desk', 'Information'],
    },
    {
      name: 'Food Service',
      volunteers: 18,
      sections: ['Lunch', 'Dinner', 'Refreshments'],
    },
    {
      name: 'Certificates',
      volunteers: 12,
      sections: ['Certificate Distribution', 'Verification'],
    },
    {
      name: 'Technical',
      volunteers: 15,
      sections: ['AV Support', 'IT Help'],
    },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Volunteer Management</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Volunteer
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search volunteers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Volunteer</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Committee</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Section</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scanned</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredVolunteers.map((volunteer) => (
                    <tr key={volunteer.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium text-gray-900">{volunteer.name}</div>
                          <div className="text-sm text-gray-500">{volunteer.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                          {volunteer.committee}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-900">{volunteer.section}</td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{volunteer.scanned}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          volunteer.status === 'Active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {volunteer.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Committees</h3>
            <div className="space-y-4">
              {committees.map((committee, index) => (
                <div key={index} className="border border-gray-200 rounded-md p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{committee.name}</h4>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      {committee.volunteers}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Sections:</span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {committee.sections.map((section, sIndex) => (
                        <span key={sIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {section}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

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
            <h3 className="text-xl font-semibold mb-4">Add Volunteer</h3>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
            />

            <input
              type="text"
              name="committee"
              placeholder="Committee"
              value={formData.committee}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
            />

            <input
              type="text"
              name="section"
              placeholder="Section"
              value={formData.section}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
            />

            <input
              type="number"
              name="scanned"
              placeholder="Scanned Count"
              value={formData.scanned}
              onChange={handleInputChange}
              className="w-full mb-3 border px-3 py-2 rounded"
              required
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
              Save Volunteer
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default VolunteerView;
