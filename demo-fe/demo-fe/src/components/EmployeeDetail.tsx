import React from "react";
import { Descriptions, Tag, Button, Skeleton } from "antd";
import { Link } from "react-router-dom";
import { EditOutlined } from "@ant-design/icons";
import type { Employee } from "../types/employee";
import { GenderDisplay } from "../types/employee";
import dayjs from "dayjs";

interface EmployeeDetailProps {
  employee: Employee;
  loading: boolean;
}

const EmployeeDetail: React.FC<EmployeeDetailProps> = ({
  employee,
  loading,
}) => {
  if (loading) {
    return <Skeleton active />;
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <h2>Chi tiết nhân viên</h2>
        <Link to={`/employees/edit/${employee.id}`}>
          <Button type="primary" icon={<EditOutlined />}>
            Chỉnh sửa
          </Button>
        </Link>
      </div>

      <Descriptions bordered column={1}>
        <Descriptions.Item label="ID">{employee.id}</Descriptions.Item>
        <Descriptions.Item label="Họ và tên">
          {employee.fullName}
        </Descriptions.Item>
        <Descriptions.Item label="Email">{employee.email}</Descriptions.Item>
        <Descriptions.Item label="Ngày sinh">
          {dayjs(employee.dateOfBirth).format("DD/MM/YYYY")}
        </Descriptions.Item>
        <Descriptions.Item label="Giới tính">
          {GenderDisplay[employee.gender]}
        </Descriptions.Item>
        <Descriptions.Item label="Số điện thoại">
          {employee.phoneNumber}
        </Descriptions.Item>
        <Descriptions.Item label="Trạng thái">
          <Tag color={employee.active ? "green" : "red"}>
            {employee.active ? "Hoạt động" : "Không hoạt động"}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Ngày tạo">
          {dayjs(employee.createdAt).format("DD/MM/YYYY HH:mm:ss")}
        </Descriptions.Item>
        <Descriptions.Item label="Ngày cập nhật">
          {dayjs(employee.updatedAt).format("DD/MM/YYYY HH:mm:ss")}
        </Descriptions.Item>
      </Descriptions>
    </div>
  );
};

export default EmployeeDetail;
