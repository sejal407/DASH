import React from 'react';
import { Shield, Users } from 'lucide-react';

const SystemRoles = ({ roles, onEdit, onView }) => {
  return (
    <div className="space-y-4">
      {roles.map((role, index) => (
        <div key={role.id || index} className="border border-gray-200 rounded-md p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-${role.color}-100`}>
                <Shield className={`w-4 h-4 text-${role.color}-600`} />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{role.name}</h4>
                <p className="text-sm text-gray-600">{role.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <Users className="w-4 h-4" /> {role.users}
            </div>
          </div>

          <div className="mt-2">
            <span className="text-sm font-medium text-gray-700">Permissions:</span>
            <div className="mt-1 flex flex-wrap gap-1">
              {role.permissions.map((perm, index) => (
                <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                  {perm}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => onEdit(role)}
              className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 rounded-md text-sm font-medium"
            >
              Edit Role
            </button>
            <button
              onClick={() => onView(role)}
              className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-md text-sm font-medium"
            >
              View Users
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SystemRoles;
