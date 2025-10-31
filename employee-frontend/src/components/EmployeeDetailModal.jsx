import React from 'react';
import { X, Mail, Phone, Building, DollarSign, Calendar, CheckCircle, XCircle } from 'lucide-react';

export default function EmployeeDetailModal({ employee, onClose }) {
  
  // A small helper component to format the detail rows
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
        {/* Modal Header */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              {employee.firstName} {employee.lastName}
            </h2>
            <p className="text-gray-600">{employee.position}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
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

        {/* Modal Footer */}
        <div className="flex justify-end gap-2 pt-6 mt-4 border-t">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 bg-gradient-to-r from-pink-500 to-teal-500 text-white rounded-full hover:from-pink-600 hover:to-teal-600 shadow-md text-sm font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}