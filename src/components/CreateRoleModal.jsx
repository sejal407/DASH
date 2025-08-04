import React, { useState } from 'react';

const CreateRoleModal = ({ onCreate, onClose }) => {
  const [roleName, setRoleName] = useState('');

  const handleSubmit = () => {
    if (roleName.trim()) {
      onCreate(roleName);
      setRoleName('');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-xl font-semibold mb-4">Create New Role</h2>
        <input
          type="text"
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4"
          value={roleName}
          onChange={(e) => setRoleName(e.target.value)}
          placeholder="Enter role name"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="text-gray-600 hover:text-gray-800">Cancel</button>
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateRoleModal;
