import React from 'react';
import { Briefcase } from 'lucide-react';

export default function DepartmentCard({ departmentName, onClick }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Clickable Header */}
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center p-4 hover:bg-gray-50"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-pink-100 to-teal-100 rounded-full">
            <Briefcase size={20} className="text-pink-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">
            {departmentName}
          </h3>
        </div>
      </button>
      {/* All expansion logic has been removed */}
    </div>
  );
}