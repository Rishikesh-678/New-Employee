import React, { useState, useEffect } from 'react';
import { fetchUniqueDepartments } from '../services/employeeService';
import DepartmentCard from '../components/DepartmentCard';

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        setLoading(true);
        const data = await fetchUniqueDepartments();
        setDepartments(data);
      } catch (err) {
        setError('Failed to fetch departments.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadDepartments();
  }, []); // Runs once on component mount

  if (loading) return <div className="p-8">Loading departments...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
        Departments
      </h1>
      
      {/* This is where the card component is used */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((deptName) => (
          <DepartmentCard key={deptName} departmentName={deptName} />
        ))}
      </div>
    </div>
  );
}