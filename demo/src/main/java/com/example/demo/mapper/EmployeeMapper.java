package com.example.demo.mapper;

import com.example.demo.dto.response.EmployeeResponseDTO;
import com.example.demo.entity.Employee;

public class EmployeeMapper {
    public static EmployeeResponseDTO toEmployeeResponseDTO(Employee employee) {
        if (employee == null) {
            return null;
        }
        EmployeeResponseDTO dto = new EmployeeResponseDTO();
        dto.setId(employee.getId());
        dto.setFullName(employee.getFullName());
        dto.setEmail(employee.getEmail());
        dto.setDateOfBirth(employee.getDateOfBirth());
        dto.setGender(employee.getGender());
        dto.setPhoneNumber(employee.getPhoneNumber());
        dto.setActive(employee.getActive());
        dto.setCreatedAt(employee.getCreatedAt());
        dto.setUpdatedAt(employee.getUpdatedAt());
        return dto;
    }
}
