import React from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Button, Space } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import EmployeeDetail from "../components/EmployeeDetail";
import { useEmployee } from "../hooks/useEmployee";

const EmployeeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const employeeId = Number(id);
  const { data: employee, isLoading } = useEmployee(employeeId);

  return (
    <Card>
      <Space style={{ marginBottom: 16 }}>
        <Link to="/employees">
          <Button icon={<ArrowLeftOutlined />}>Quay lại</Button>
        </Link>
      </Space>

      {employee && <EmployeeDetail employee={employee} loading={isLoading} />}
    </Card>
  );
};

export default EmployeeDetailPage;
