import React, { useState, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';
import EmployeeModal from '../components/EmployeeModal';
import EmployeeDetailModal from '../components/EmployeeDetailModal';
import EmployeeCard from '../components/EmployeeCard';
import Pagination from '../components/Pagination';
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
  fetchEmployeesByDepartment,
  fetchEmployeeById,
  fetchUniqueDepartments, 
  fetchUniquePositions,
  fetchEmployeesByPosition,
  fetchEmployeesByStatus
} from '../services/employeeService';

export default function HomePage() {
  const [employees, setEmployees] = useState([]);
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  
  const [filterType, setFilterType] = useState('all'); 
  const [filterValue, setFilterValue] = useState('');
  
  const [departmentsList, setDepartmentsList] = useState([]);
  const [positionsList, setPositionsList] = useState([]);

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isFiltered, setIsFiltered] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', department: '',
    position: '', salary: '', hireDate: '', phone: '', isActive: true
  });

  useEffect(() => {
    if (!isFiltered) {
      loadEmployees(currentPage);
    }
  }, [currentPage, isFiltered]); 

  useEffect(() => {
    const loadFilterData = async () => {
      try {
        const [depts, posits] = await Promise.all([
          fetchUniqueDepartments(),
          fetchUniquePositions()
        ]);
        setDepartmentsList(depts);
        setPositionsList(posits);
      } catch (error) {
        console.error("Failed to load filter data:", error);
      }
    };
    loadFilterData();
  }, []); 

  const loadEmployees = async (page) => {
    try {
      const data = await fetchEmployees(page);
      setEmployees(data.content);
      setTotalPages(data.totalPages);
      setCurrentPage(data.number);
      setIsFiltered(false);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
    setFilterValue(''); 
  };
  
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee.id, formData);
      } else {
        await createEmployee(formData);
      }
      resetFormAndCloseModal();
      loadEmployees(currentPage); 
    } catch (error) {
      console.error('Error saving employee:', error);
    }
  };

  // --- UPDATED ---
  // This function now closes the view modal after delete
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await deleteEmployee(id);
        setShowViewModal(false); // <-- Close the view modal
        loadEmployees(currentPage); // Reload current page
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  };

  // --- UPDATED ---
  // This function now closes the view modal and opens the edit modal
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormData({
      firstName: employee.firstName, lastName: employee.lastName, email: employee.email,
      department: employee.department, position: employee.position, salary: employee.salary,
      hireDate: employee.hireDate, phone: employee.phone, isActive: employee.isActive
    });
    setShowViewModal(false); // <-- Close the view modal
    setShowAddEditModal(true); // <-- Open the edit modal
  };

  const handleViewDetails = (employee) => {
    setSelectedEmployee(employee);
    setShowViewModal(true);
  };

  const resetFormAndCloseModal = () => {
    setFormData({
      firstName: '', lastName: '', email: '', department: '',
      position: '', salary: '', hireDate: '', phone: '', isActive: true
    });
    setEditingEmployee(null);
    setShowAddEditModal(false);
  };
  
  const handleSearch = async () => {
    // ... (This function remains unchanged) ...
    if (!filterValue) return; 

    let data = [];
    try {
      switch (filterType) {
        case 'name':
          data = await searchEmployees(filterValue);
          break;
        case 'department':
          data = await fetchEmployeesByDepartment(filterValue);
          break;
        case 'position':
          data = await fetchEmployeesByPosition(filterValue);
          break;
        case 'status':
          data = await fetchEmployeesByStatus(filterValue === 'true');
          break;
        case 'id':
          const employee = await fetchEmployeeById(filterValue);
          data = [employee];
          break;
        default:
          return;
      }
      setEmployees(data);
      setIsFiltered(true);
      setTotalPages(0);
      setCurrentPage(0);
    } catch (error) {
      console.error('Error during search/filter:', error);
      setEmployees([]);
      if (filterType === 'id') alert('Employee not found with ID: ' + filterValue);
    }
  };
  
  const handleKeyDown = (e) => {
    // ... (This function remains unchanged) ...
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const clearFilters = () => {
    // ... (This function remains unchanged) ...
    setIsFiltered(false);
    setFilterType('all');
    setFilterValue('');
    setCurrentPage(0);
  };

  const renderFilterValueInput = () => {
    // ... (This function remains unchanged) ...
    const commonClasses = "flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm";
    switch (filterType) {
      case 'name':
        return <input type="text" placeholder="Search by name..." value={filterValue} onChange={(e) => setFilterValue(e.target.value)} onKeyDown={handleKeyDown} className={commonClasses} />;
      case 'id':
        return <input type="number" placeholder="Search by Employee ID..." value={filterValue} onChange={(e) => setFilterValue(e.target.value)} onKeyDown={handleKeyDown} className={commonClasses} />;
      case 'department':
        return <select value={filterValue} onChange={(e) => setFilterValue(e.target.value)} className={commonClasses}> <option value="">Select a department...</option> {departmentsList.map(dept => <option key={dept} value={dept}>{dept}</option>)} </select>;
      case 'position':
        return <select value={filterValue} onChange={(e) => setFilterValue(e.target.value)} className={commonClasses}> <option value="">Select a position...</option> {positionsList.map(pos => <option key={pos} value={pos}>{pos}</option>)} </select>;
      case 'status':
        return <select value={filterValue} onChange={(e) => setFilterValue(e.target.value)} className={commonClasses}> <option value="">Select a status...</option> <option value="true">Active</option> <option value="false">Inactive</option> </select>;
      default:
        return <input type="text" placeholder="Select a filter type..." className={commonClasses} disabled />;
    }
  };

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header and Add Button (Unchanged) */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Employees</h1>
          <button
            onClick={() => setShowAddEditModal(true)}
            className="flex items-center justify-center gap-1.5 bg-gradient-to-r from-pink-500 to-teal-500 text-white px-4 py-2 rounded-full hover:from-pink-600 hover:to-teal-600 transition text-sm font-medium shadow-md ml-auto"
          >
            <Plus size={16} />
            Add Employee
          </button>
        </div>

        {/* Filter Bar (Unchanged) */}
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-2">
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setFilterValue(''); 
              }}
              className="px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm"
            >
              <option value="all">Filter by...</option>
              <option value="name">Name</option>
              <option value="id">Employee ID</option>
              <option value="department">Department</option>
              <option value="position">Position</option>
              <option value="status">Status</option>
            </select>
            {renderFilterValueInput()}
            <button
              type="button"
              onClick={handleSearch}
              disabled={!filterValue || filterType === 'all'} 
              className="bg-gradient-to-r from-pink-500 to-teal-500 text-white px-5 py-2 rounded-full hover:from-pink-600 hover:to-teal-600 transition flex items-center gap-1.5 text-sm font-medium shadow-md justify-center disabled:opacity-50"
            >
              <Search size={16} />
              Search
            </button>
            <button
              type="button"
              onClick={clearFilters}
              className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-50 transition text-sm font-medium justify-center"
            >
              Clear
            </button>
          </div>
        </div>
        
        {/* Employee Card Grid (Unchanged) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.length > 0 ? (
            employees.map((employee) => (
              <EmployeeCard 
                key={employee.id} 
                employee={employee}
                onViewDetails={() => handleViewDetails(employee)}
              />
            ))
          ) : (
             <div className="md:col-span-2 lg:col-span-3 bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
              No employees found
            </div>
          )}
        </div>
        
        {/* Pagination Controls (Unchanged) */}
        {!isFiltered && totalPages > 1 && (
          <div className="mt-8">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}

        {/* Add/Edit Modal (Unchanged) */}
        {showAddEditModal && (
          <EmployeeModal
            editingEmployee={editingEmployee}
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            onClose={resetFormAndCloseModal}
          />
        )}
        
        {/* --- THIS IS THE FIX --- */}
        {/* The onEdit and onDelete props are now being passed to the modal */}
        {showViewModal && selectedEmployee && (
          <EmployeeDetailModal
            employee={selectedEmployee}
            onClose={() => setShowViewModal(false)}
            onEdit={() => handleEdit(selectedEmployee)}
            onDelete={() => handleDelete(selectedEmployee.id)}
          />
        )}
      </div>
    </div>
  );
}