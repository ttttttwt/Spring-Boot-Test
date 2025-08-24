import axios from "axios";
import type {
    Employee,
    EmployeeCreateInput,
    EmployeeUpdateInput,
} from "../types/employee";

const BASE_URL = "/api/employees";

export const employeeApi = {
  getAll: async (): Promise<Employee[]> => {
    const response = await axios.get(BASE_URL);
    return response.data;
  },

  getById: async (id: number): Promise<Employee> => {
    const response = await axios.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  create: async (employee: EmployeeCreateInput): Promise<Employee> => {
    console.log("Creating employee:", employee);
    const response = await axios.post(BASE_URL, employee);
    return response.data;
  },

  update: async (
    id: number,
    employee: EmployeeUpdateInput
  ): Promise<Employee> => {
    const response = await axios.put(`${BASE_URL}/${id}`, employee);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${BASE_URL}/${id}`);
  },
};
