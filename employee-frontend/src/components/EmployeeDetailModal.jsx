import React from 'react';
import { Mail, Phone, Building, DollarSign, Calendar, CheckCircle, XCircle, Edit2, Trash2 } from 'lucide-react';
// import { X } from 'lucide-react'; // No longer needed

export default function EmployeeDetailModal({ employee, onClose, onEdit, onDelete }) {
  
  const DetailRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3 py-2">
      <Icon className="text-pink-500 mt-1 flex-shrink-0" size={16} />
      <div className="min-w-0">
        <dt className="text-sm text-gray-500">{label}</dt>
        <dd className="text-base text-gray-800 font-medium break-words">{value}</dd>
      </div>
    </div>
  );
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        
        {/* --- UPDATED HEADER --- */}
        <div className="flex justify-between items-center mb-4">
          {/* Left Side: Title */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              {employee.firstName} {employee.lastName}
            </h2>
            <p className="text-gray-600">{employee.position}</p>
          </div>
          
          {/* Right Side: Edit Button (X button removed) */}
          <button
            type="button"
            onClick={onEdit}
            className="p-2 text-pink-600 hover:text-pink-800 hover:bg-pink-100 rounded-lg"
          >
            <Edit2 size={20} />
          </button>
        </div>
        
        {/* Employee Details List */}
        <dl className="space-y-2">
          <DetailRow 
            icon={employee.isActive ? CheckCircle : XCircle}
            label="Status"
            value={
              <span className={`px-2.5 py-0.5 rounded-full text-sm font-medium ${
                employee.isActive
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {employee.isActive ? 'Active' : 'Inactive'}
              </span>
            }
          />
          <DetailRow icon={Mail} label="Email" value={employee.email} />
          <DetailRow icon={Phone} label="Phone" value={employee.phone} />
          <DetailRow icon={Building} label="Department" value={employee.department} />
          <DetailRow icon={DollarSign} label="Salary" value={`Rs ${employee.salary.toLocaleString()}`} />
          <DetailRow 
            icon={Calendar} 
            label="Hire Date" 
            value={new Date(employee.hireDate).toLocaleDateString()} 
          />
        </dl>

        {/* Footer with Close and Delete */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-6 mt-4 border-t">
          <button
            type="button"
            onClick={onDelete}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 shadow-md text-sm font-medium"
          >
            <Trash2 size={16} />
            Delete Employee
          </button>
          
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 border border-gray-300 rounded-full hover:bg-gray-50 text-sm font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}