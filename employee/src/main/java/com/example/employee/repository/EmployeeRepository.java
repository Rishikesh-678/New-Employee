
package com.example.employee.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.employee.model.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    
    Optional<Employee> findByEmail(String email);
    
    List<Employee> findByDepartmentIgnoreCase(String department);
    
    List<Employee> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(String firstName, String lastName);

    @Query("SELECT DISTINCT e.department FROM Employee e ORDER BY e.department")
    List<String> findDistinctDepartments();

    List<Employee> findByPositionIgnoreCase(String position);
    
    // For filtering by active status
    List<Employee> findByIsActive(boolean isActive);

    // For populating the "Position" dropdown
    @Query("SELECT DISTINCT e.position FROM Employee e ORDER BY e.position")
    List<String> findDistinctPositions();
}