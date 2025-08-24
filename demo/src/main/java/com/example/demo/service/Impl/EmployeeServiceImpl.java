package com.example.demo.service.Impl;

import com.example.demo.dto.request.EmployeeUpdateDTO;
import com.example.demo.dto.response.EmployeeResponseDTO;
import com.example.demo.entity.Employee;
import com.example.demo.mapper.EmployeeMapper;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.service.EmployeeService;
import com.example.demo.utlize.PasswordEncode;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;


    @Override
    public List<EmployeeResponseDTO> getAllEmployees() {
        try {
        List<Employee> employees = employeeRepository.findAll();
        return employees.stream().map(EmployeeMapper::toEmployeeResponseDTO).toList();
        } catch (Exception e) {
            // log error if needed
            throw new EntityNotFoundException("Error retrieving employees", e);
        }
    }

    @Override
    public EmployeeResponseDTO getEmployeeById(Long id) {
        try {
        Employee employee = employeeRepository.findById(id).orElse(null);
        if (employee != null) {
            return EmployeeMapper.toEmployeeResponseDTO(employee);
        }
        return  null;
        } catch (Exception e) {
            // log error if needed
            throw new EntityNotFoundException("Error retrieving employee", e);
        }
    }

    @Override
    public EmployeeResponseDTO createEmployee(Employee employee) {
        try {
        String hashPassword = PasswordEncode.encode(employee.getHashedPassword());
        // lấy thời gian hiện tại
        LocalDateTime now = LocalDateTime.now();
        employee.setCreatedAt(now);
        employee.setHashedPassword(hashPassword);
        employee.setUpdatedAt(now);
        Employee employee1 = employeeRepository.save(employee);
        return EmployeeMapper.toEmployeeResponseDTO(employee1);
        } catch (Exception e) {
            // log error if needed
            throw new RuntimeException("Error creating employee", e);
        }
    }

    @Override
    public EmployeeResponseDTO updateEmployee(Long id, EmployeeUpdateDTO employee) {
        try {
        Employee employee1 = employeeRepository.findById(id).orElse(null);
        if (employee1 != null) {
            employee1.setFullName(employee.getFullName());
            employee1.setDateOfBirth(employee.getDateOfBirth());
            employee1.setGender(employee.getGender());
            employee1.setPhoneNumber(employee.getPhoneNumber());
            employee1.setActive(employee.getActive());
            // lấy thời gian hiện tại
            LocalDateTime now = LocalDateTime.now();
            employee1.setUpdatedAt(now);
            return EmployeeMapper.toEmployeeResponseDTO(employeeRepository.save(employee1));
        }
        return null;
        } catch (Exception e) {
            // log error if needed
            throw  new RuntimeException("Error updating employee", e);
        }
    }

    @Override
    public Boolean deleteEmployee(Long id) {
        try {
            if (employeeRepository.existsById(id)) {
                employeeRepository.deleteById(id);
                return true;
            }
            return false;
        } catch (Exception e) {
            // log error if needed
            throw  new RuntimeException("Error deleting employee", e);
        }
    }
}
