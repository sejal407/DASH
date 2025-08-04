import React, { useState } from 'react';
import { Plus, Shield, Users, Settings, Save, X } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';

const RolePages = () => {
  const [activeTab, setActiveTab] = useState('roles');

  const [roles, setRoles] = useLocalStorage('roles', [
    {
      id: 1,
      name: 'Super Admin',
      description: 'Full system access with all permissions',
      users: 2,
      permissions: ['Create Events', 'Manage Users', 'System Settings', 'View Reports'],
      color: 'red',
    },
    {
      id: 2,
      name: 'Event Manager',
      description: 'Can create and manage events',
      users: 5,
      permissions: ['Create Events', 'Manage Volunteers', 'View Reports'],
      color: 'blue',
    },
    {
      id: 3,
      name: 'Committee Head',
      description: 'Manages volunteers within assigned committee',
      users: 12,
      permissions: ['Manage Committee Volunteers', 'View Section Reports'],
      color: 'green',
    },
    {
      id: 4,
      name: 'Volunteer',
      description: 'Can scan students and update attendance',
      users: 142,
      permissions: ['Scan Students', 'Update Attendance'],
      color: 'gray',
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({
    isOpen: false,
    roleId: null,
  });

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: [],
    userCount: 0,
    color: 'blue',
  });

  const openModal = (role) => {
    if (role) {
      setEditingRole(role);
      setFormData(role);
    } else {
      setEditingRole(null);
      setFormData({
        name: '',
        description: '',
        permissions: [],
        userCount: 0,
        color: 'blue',
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingRole(null);
    setFormData({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingRole) {
      setRoles(
        roles.map((role) =>
          role.id === editingRole.id ? { ...role, ...formData } : role
        )
      );
    } else {
      const newRole = {
        id: Date.now().toString(),
        ...formData,
      };
      setRoles([...roles, newRole]);
    }

    closeModal();
  };

  const handleDelete = (roleId) => {
    setDeleteConfirm({ isOpen: true, roleId });
  };

  const confirmDelete = () => {
    if (deleteConfirm.roleId) {
      setRoles(roles.filter((role) => role.id !== deleteConfirm.roleId));
    }
    setDeleteConfirm({ isOpen: false, roleId: null });
  };

  const handleChange = (e) => {
    const value = e.target.type === 'number' ? Number(e.target.value) : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handlePermissionToggle = (permission) => {
    const currentPermissions = formData.permissions || [];
    const updatedPermissions = currentPermissions.includes(permission)
      ? currentPermissions.filter((p) => p !== permission)
      : [...currentPermissions, permission];

    setFormData({
      ...formData,
      permissions: updatedPermissions,
    });
  };

  const permissions = [
    'Create Events',
    'Edit Events',
    'Delete Events',
    'Manage Users',
    'Manage Volunteers',
    'Scan Students',
    'View Reports',
    'Export Data',
    'System Settings',
    'Role Management',
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Role & Permissions Management</h1>
        <button
          onClick={() => openModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Role
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Roles</h3>
            <div className="space-y-4">
              {roles.map((role) => (
                <div key={role.id} className="border border-gray-200 rounded-md p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          role.color === 'red'
                            ? 'bg-red-100'
                            : role.color === 'blue'
                            ? 'bg-blue-100'
                            : role.color === 'green'
                            ? 'bg-green-100'
                            : 'bg-gray-100'
                        }`}
                      >
                        <Shield
                          className={`w-4 h-4 ${
                            role.color === 'red'
                              ? 'text-red-600'
                              : role.color === 'blue'
                              ? 'text-blue-600'
                              : role.color === 'green'
                              ? 'text-green-600'
                              : 'text-gray-600'
                          }`}
                        />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{role.name}</h4>
                        <p className="text-sm text-gray-600">{role.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      {role.users}
                    </div>
                  </div>

                  <div className="mt-3">
                    <span className="text-sm font-medium text-gray-700">Permissions:</span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {role.permissions.map((permission, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                        >
                          {permission}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 rounded-md text-sm font-medium"
                      onClick={() => openModal(role)}
                    >
                      Edit Role
                    </button>
                    <button
                      className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-md text-sm font-medium"
                    >
                      View Users
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Permission Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Permissions</h3>
            <div className="grid grid-cols-1 gap-3">
              {permissions.map((permission, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div className="flex items-center gap-3">
                    <Settings className="w-4 h-4 text-gray-600" />
                    <span className="text-gray-900">{permission}</span>
                  </div>
                  <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Role Assignment</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select User</label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2">
                  <option>Select a user...</option>
                  <option>John Doe</option>
                  <option>Jane Smith</option>
                  <option>Mike Johnson</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assign Role</label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2">
                  <option>Select a role...</option>
                  <option>Event Manager</option>
                  <option>Committee Head</option>
                  <option>Volunteer</option>
                </select>
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium">
                Assign Role
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingRole ? 'Edit Role' : 'Create New Role'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name || ''}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="Enter role name..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description || ''}
              onChange={handleChange}
              rows={3}
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="Enter role description..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Color Theme</label>
              <select
                name="color"
                value={formData.color || 'blue'}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg"
              >
                <option value="blue">Blue</option>
                <option value="green">Green</option>
                <option value="red">Red</option>
                <option value="gray">Gray</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">User Count</label>
              <input
                type="number"
                name="userCount"
                value={formData.userCount || 0}
                onChange={handleChange}
                min="0"
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
            <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto border border-gray-300 rounded-lg p-3">
              {permissions.map((permission) => (
                <label key={permission} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={(formData.permissions || []).includes(permission)}
                    onChange={() => handlePermissionToggle(permission)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{permission}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center"
            >
              <X size={16} className="mr-2" />
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
            >
              <Save size={16} className="mr-2" />
              {editingRole ? 'Update Role' : 'Create Role'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, roleId: null })}
        onConfirm={confirmDelete}
        title="Delete Role"
        message="Are you sure you want to delete this role? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default RolePages;
