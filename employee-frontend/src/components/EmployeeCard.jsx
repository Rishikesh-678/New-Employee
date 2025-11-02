import React from 'react';

export default function EmployeeCard({ employee, onViewDetails }) {
  return (
    <button
      type="button"
      onClick={onViewDetails}
      // --- FIX ---
      // Removed 'justify-between' from this line
      className="bg-white rounded-lg shadow-md p-5 flex flex-col transition-shadow hover:shadow-lg text-left"
    >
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
        
        {/* Key Details (no border) */}
        <div className="space-y-2 text-sm">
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
    </button>
  );
}