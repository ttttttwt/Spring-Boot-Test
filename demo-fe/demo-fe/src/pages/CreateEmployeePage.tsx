import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, Button, Space, message } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import EmployeeForm from "../components/EmployeeForm";
import { useCreateEmployee } from "../hooks/useEmployee";
import type { EmployeeCreateInput } from "../types/employee";

const CreateEmployeePage: React.FC = () => {
  const navigate = useNavigate();
  const createEmployee = useCreateEmployee();

  const handleSubmit = (employee: EmployeeCreateInput) => {
    createEmployee.mutate(employee, {
      onSuccess: () => {
        message.success("Nhân viên đã được tạo thành công");
        navigate("/employees");
      },
      onError: (error: any) => {
        message.error(`Lỗi: ${error.message}`);
      },
    });
  };

  return (
    <Card title="Tạo mới nhân viên">
      <Space style={{ marginBottom: 16 }}>
        <Link to="/employees">
          <Button icon={<ArrowLeftOutlined />}>Quay lại</Button>
        </Link>
      </Space>

      <EmployeeForm
        onSubmit={handleSubmit}
        loading={createEmployee.isPending}
      />
    </Card>
  );
};

export default CreateEmployeePage;
