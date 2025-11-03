import React, { useState, useEffect } from 'react';
// import { X, Loader2, Briefcase } from 'lucide-react'; // X removed
import { Loader2, Briefcase } from 'lucide-react';
import { fetchEmployeesByDepartment } from '../services/employeeService';

export default function DepartmentModal({ departmentName, onClose }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadEmployees = async () => {
      if (!departmentName) return;
      try {
        setLoading(true);
        setError(null);
        const data = await fetchEmployeesByDepartment(departmentName);
        setEmployees(data);
      } catch (err) {
        setError('Failed to load employees for this department.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadEmployees();
  }, [departmentName]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md max-h-[90vh] flex flex-col">
        {/* --- UPDATED HEADER --- */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-pink-100 to-teal-100 rounded-full">
              <Briefcase size={20} className="text-pink-600" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              {departmentName}
            </h2>
          </div>
          {/* The 'X' button was here and has been removed */}
        </div>

        {/* Modal Body: Employee List */}
        <div className="flex-1 overflow-y-auto pr-2">
          {loading && (
            <div className="flex justify-center items-center gap-2 text-gray-600 p-8">
              <Loader2 size={16} className="animate-spin" />
              <span>Loading employees...</span>
            </div>
          )}
          {error && <div className="text-red-500 text-center p-8">{error}</div>}
          
          {!loading && !error && (
            <ul className="space-y-3">
              {employees.length > 0 ? (
                employees.map((emp) => (
                  <li key={emp.id} className="flex justify-between items-center text-sm p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="font-medium text-gray-800">{emp.firstName} {emp.lastName}</span>
                      <span className="block text-gray-600">{emp.position}</span>
                    </div>
                    <span className="text-gray-600 break-all text-right ml-2">{emp.email}</span>
                  </li>
                ))
              ) : (
                <li className="text-gray-500 text-center p-8">
                  No employees found in this department.
                </li>
              )}
            </ul>
          )}
        </div>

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