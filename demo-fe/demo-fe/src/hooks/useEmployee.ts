import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { employeeApi } from "../services/employeeApi";
import type { EmployeeCreateInput, EmployeeUpdateInput } from "../types/employee";

export const useEmployees = () => {
  return useQuery({
    queryKey: ["employees"],
    queryFn: employeeApi.getAll,
  });
};

export const useEmployee = (id: number) => {
  return useQuery({
    queryKey: ["employee", id],
    queryFn: () => employeeApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (employee: EmployeeCreateInput) => employeeApi.create(employee),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });
};

export const useUpdateEmployee = (id: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (employee: EmployeeUpdateInput) =>
      employeeApi.update(id, employee),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["employee", id] });
    },
  });
};

export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => employeeApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });
};
