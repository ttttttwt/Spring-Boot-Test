package com.example.demo.service;

import com.example.demo.dto.request.EmployeeUpdateDTO;
import com.example.demo.dto.response.EmployeeResponseDTO;
import com.example.demo.entity.Employee;

import java.util.List;

public interface EmployeeService {
    //get all employees
    List<EmployeeResponseDTO> getAllEmployees();
    //get employee by id
    EmployeeResponseDTO getEmployeeById(Long id);
    //create employee
    EmployeeResponseDTO createEmployee(Employee employee);
    //update employee
    EmployeeResponseDTO updateEmployee(Long id, EmployeeUpdateDTO employee);
    //delete employee
    Boolean deleteEmployee(Long id);
}
