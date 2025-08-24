import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Card, Button, Space, message, Skeleton } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import EmployeeForm from "../components/EmployeeForm";
import { useEmployee, useUpdateEmployee } from "../hooks/useEmployee";
import type { EmployeeUpdateInput } from "../types/employee";

const EditEmployeePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const employeeId = Number(id);
  const navigate = useNavigate();

  const { data: employee, isLoading } = useEmployee(employeeId);
  const updateEmployee = useUpdateEmployee(employeeId);

  const handleSubmit = (values: EmployeeUpdateInput) => {
    updateEmployee.mutate(values, {
      onSuccess: () => {
        message.success("Nhân viên đã được cập nhật thành công");
        navigate(`/employees/${employeeId}`);
      },
      onError: (error: any) => {
        message.error(`Lỗi: ${error.message}`);
      },
    });
  };

  return (
    <Card title="Chỉnh sửa nhân viên">
      <Space style={{ marginBottom: 16 }}>
        <Link to={`/employees/${employeeId}`}>
          <Button icon={<ArrowLeftOutlined />}>Quay lại</Button>
        </Link>
      </Space>

      {isLoading ? (
        <Skeleton active />
      ) : (
        employee && (
          <EmployeeForm
            initialValues={employee}
            onSubmit={handleSubmit}
            loading={updateEmployee.isPending}
            isEdit={true}
          />
        )
      )}
    </Card>
  );
};

export default EditEmployeePage;
