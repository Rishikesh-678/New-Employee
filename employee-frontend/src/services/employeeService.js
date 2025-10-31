const API_URL = 'http://localhost:8080/api/employees';

/**
 * Fetches a paginated list of employees.
 * 
 */
// MODIFIED for Pagination
export const fetchEmployees = async (page = 0, size = 9) => {
  // Use URLSearchParams to build the query string
  const params = new URLSearchParams({
    page: page,
    size: size,
    sort: 'firstName' // Optional: default sort
  });

  const response = await fetch(`${API_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to fetch employees');
  }
  // The Spring Page<> object will be returned
  return await response.json();
};

/**
 * Fetches a single employee by their ID.
 */
export const fetchEmployeeById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch employee by ID');
  }
  return await response.json();
};

/**
 * Creates a new employee.
 */
export const createEmployee = async (employeeData) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employeeData)
  });
  if (!response.ok) {
    throw new Error('Failed to create employee');
  }
  return await response.json();
};

/**
 * Updates an existing employee.
 */
export const updateEmployee = async (id, employeeData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employeeData)
  });
  if (!response.ok) {
    throw new Error('Failed to update employee');
  }
  return await response.json();
};

/**
 * Deletes an employee by their ID.
 */
export const deleteEmployee = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) {
    throw new Error('Failed to delete employee');
  }
  return true; // Or response.json() if your backend returns something
};

/**
 * Searches for employees by keyword (first or last name).
 */
export const searchEmployees = async (keyword) => {
  const response = await fetch(`${API_URL}/search?keyword=${keyword}`);
  if (!response.ok) {
    throw new Error('Failed to search employees');
  }
  return await response.json();
};

/**
 * Fetches all employees belonging to a specific department.
 */
export const fetchEmployeesByDepartment = async (department) => {
  const response = await fetch(`${API_URL}/department/${department}`);
  if (!response.ok) {
    throw new Error('Failed to fetch employees by department');
  }
  return await response.json();
};

/**
 * NEW FUNCTION for Departments Page
 * Fetches a list of all unique department names.
 */
export const fetchUniqueDepartments = async () => {
  const response = await fetch(`${API_URL}/departments`);
  if (!response.ok) {
    throw new Error('Failed to fetch departments');
  }
  return await response.json();

};
export const fetchUniquePositions = async () => {
  const response = await fetch(`${API_URL}/positions`);
  if (!response.ok) {
    throw new Error('Failed to fetch positions');
  }
  return await response.json();
};

/**
 * NEW
 * Fetches all employees belonging to a specific position.
 */
export const fetchEmployeesByPosition = async (position) => {
  const response = await fetch(`${API_URL}/position/${position}`);
  if (!response.ok) {
    throw new Error('Failed to fetch employees by position');
  }
  return await response.json();
};

/**
 * NEW
 * Fetches all employees by their active status.
 */
export const fetchEmployeesByStatus = async (isActive) => {
  const response = await fetch(`${API_URL}/status/${isActive}`);
  if (!response.ok) {
    throw new Error('Failed to fetch employees by status');
  }
  return await response.json();
};