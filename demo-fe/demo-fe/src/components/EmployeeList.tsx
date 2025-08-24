import React from "react";
import { Table, Button, Space, Popconfirm, Tag } from "antd";
import { Link } from "react-router-dom";
import { DeleteOutlined, EditOutlined, EyeOutlined } from "@ant-design/icons";
import type { Employee } from "../types/employee";
import { Gender, GenderDisplay } from "../types/employee";
import { useDeleteEmployee } from "../hooks/useEmployee";
import dayjs from "dayjs";

interface EmployeeListProps {
  employees: Employee[];
  loading: boolean;
}

const EmployeeList: React.FC<EmployeeListProps> = ({ employees, loading }) => {
  const deleteEmployee = useDeleteEmployee();

  const handleDelete = (id: number) => {
    deleteEmployee.mutate(id);
  };

  const columns = [
    {
      title: "Họ và tên",
      dataIndex: "fullName",
      key: "fullName",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Ngày sinh",
      dataIndex: "dateOfBirth",
      key: "dateOfBirth",
      render: (date: string) => dayjs(date).format("DD/MM/YYYY"),
    },
    {
      title: "Giới tính",
      dataIndex: "gender",
      key: "gender",
      render: (gender: Gender) => GenderDisplay[gender],
    },
    {
      title: "Số điện thoại",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
    },
    {
      title: "Trạng thái",
      dataIndex: "active",
      key: "active",
      render: (active: boolean) => (
        <Tag color={active ? "green" : "red"}>
          {active ? "Hoạt động" : "Không hoạt động"}
        </Tag>
      ),
    },
    {
      title: "Thao tác",
      key: "action",
      render: (_: any, record: Employee) => (
        <Space size="middle">
          <Link to={`/employees/${record.id}`}>
            <Button icon={<EyeOutlined />} type="text" />
          </Link>
          <Link to={`/employees/edit/${record.id}`}>
            <Button icon={<EditOutlined />} type="text" />
          </Link>
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa nhân viên này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button
              icon={<DeleteOutlined />}
              type="text"
              danger
              loading={deleteEmployee.isPending}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      dataSource={employees}
      columns={columns}
      rowKey="id"
      loading={loading}
      pagination={{ pageSize: 10 }}
    />
  );
};

export default EmployeeList;
