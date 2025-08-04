import React from 'react';

const RoleAssignment = ({ users, roles, onAssign }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Role Assignment</h3>
      <div className="space-y-4">
        {/* User Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Select User</label>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2">
            {users.map((user, index) => (
              <option key={index}>{user}</option>
            ))}
          </select>
        </div>

        {/* Role Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Assign Role</label>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2">
            {roles.map((role) => (
              <option key={role.id}>{role.name}</option>
            ))}
          </select>
        </div>

        {/* Assign Button */}
        <button
          onClick={onAssign}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium"
        >
          Assign Role
        </button>
      </div>
    </div>
  );
};

export default RoleAssignment;
