import React from "react";
import { Button, Card, Space, Typography } from "antd";
import { Link } from "react-router-dom";
import { PlusOutlined } from "@ant-design/icons";
import EmployeeList from "../components/EmployeeList";
import { useEmployees } from "../hooks/useEmployee";

const { Title } = Typography;

const EmployeeListPage: React.FC = () => {
  const { data: employees = [], isLoading } = useEmployees();

  return (
    <Card>
      <Space
        style={{
          width: "100%",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <Title level={2}>Danh sách nhân viên</Title>
        <Link to="/employees/create">
          <Button type="primary" icon={<PlusOutlined />}>
            Thêm nhân viên
          </Button>
        </Link>
      </Space>

      <EmployeeList employees={employees} loading={isLoading} />
    </Card>
  );
};

export default EmployeeListPage;
