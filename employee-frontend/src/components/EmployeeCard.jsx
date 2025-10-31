import React from 'react';
import { Edit2, Trash2, Eye } from 'lucide-react';

export default function EmployeeCard({ employee, onViewDetails, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-5 flex flex-col justify-between transition-shadow hover:shadow-lg">
      <div>
        <div className="flex justify-between items-start mb-3">
          {/* Left-side Info */}
          <div>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-pink-100 to-teal-100 text-gray-800 mb-2">
              ID: #{employee.id}
            </span>
            <h3 className="font-semibold text-lg text-gray-800">
              {employee.firstName} {employee.lastName}
            </h3>
            <p className="text-sm text-gray-600">{employee.position}</p>
          </div>
          
          {/* Right-side Status Badge */}
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
            employee.isActive
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {employee.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
        
        {/* Key Details */}
        <div className="space-y-2 text-sm border-t pt-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Email:</span>
            <span className="text-gray-800 font-medium break-all">{employee.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Department:</span>
            <span className="text-gray-800 font-medium">{employee.department}</span>
          </div>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex gap-2 mt-4 pt-4 border-t">
        {/* View Button */}
        <button
          onClick={onViewDetails}
          className="flex-1 flex items-center justify-center gap-1.5 text-sm bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          <Eye size={16} />
          View
        </button>
        
        {/* Edit Button */}
        <button
          onClick={onEdit}
          className="p-2 text-pink-600 hover:text-pink-800 hover:bg-pink-100 rounded-lg"
          aria-label="Edit employee"
        >
          <Edit2 size={18} />
        </button>

        {/* Delete Button */}
        <button
          onClick={onDelete}
          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg"
          aria-label="Delete employee"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}