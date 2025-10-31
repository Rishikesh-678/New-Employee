import React, { useState } from 'react';
import { fetchEmployeesByDepartment } from '../services/employeeService';
import { Briefcase, ChevronDown, Loader2 } from 'lucide-react';

export default function DepartmentCard({ departmentName }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleToggle = async () => {
    // Only fetch if expanding and employees haven't been fetched yet
    if (!isExpanded && employees.length === 0) {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchEmployeesByDepartment(departmentName);
        setEmployees(data);
      } catch (err) {
        setError('Failed to load employees.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    // Toggle the expansion state
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Clickable Header */}
      <button
        onClick={handleToggle}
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
        <ChevronDown
          size={20}
          className={`text-gray-500 transition-transform ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Expandable Content */}
      {isExpanded && (
        <div className="p-4 border-t border-gray-100">
          {loading && (
            <div className="flex justify-center items-center gap-2 text-gray-600">
              <Loader2 size={16} className="animate-spin" />
              <span>Loading employees...</span>
            </div>
          )}
          {error && <div className="text-red-500 text-center">{error}</div>}
          
          {!loading && !error && (
            <ul className="space-y-2">
              {employees.length > 0 ? (
                employees.map((emp) => (
                  <li key={emp.id} className="flex justify-between items-center text-sm">
                    <span className="text-gray-700">{emp.firstName} {emp.lastName}</span>
                    <span className="text-gray-500">{emp.position}</span>
                  </li>
                ))
              ) : (
                <li className="text-gray-500 text-center">No employees found in this department.</li>
              )}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}