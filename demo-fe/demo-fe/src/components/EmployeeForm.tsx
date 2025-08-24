import React from "react";
import { Form, Input, DatePicker, Select, Switch, Button, Space } from "antd";
import {
  Gender,
  GenderDisplay,
  type EmployeeCreateInput,
  type EmployeeUpdateInput,
  type Employee,
} from "../types/employee";
import dayjs from "dayjs";

interface EmployeeFormProps {
  initialValues?: Employee;
  onSubmit: (values: EmployeeCreateInput | EmployeeUpdateInput) => void;
  loading: boolean;
  isEdit?: boolean;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({
  initialValues,
  onSubmit,
  loading,
  isEdit = false,
}) => {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    const formattedValues = {
      ...values,
      dateOfBirth: values.dateOfBirth.format("YYYY-MM-DD"),
    };
    onSubmit(formattedValues);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={
        initialValues
          ? {
              ...initialValues,
              dateOfBirth: dayjs(initialValues.dateOfBirth),
            }
          : {
              active: true,
              gender: Gender.MALE,
            }
      }
      onFinish={handleSubmit}
    >
      <Form.Item
        label="Họ và tên"
        name="fullName"
        rules={[
          { required: true, message: "Vui lòng nhập họ và tên" },
          { min: 4, message: "Họ và tên phải có ít nhất 4 ký tự" },
          { max: 160, message: "Họ và tên không được vượt quá 160 ký tự" },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: "Vui lòng nhập email" },
          { type: "email", message: "Email không hợp lệ" },
        ]}
        hidden={isEdit} // Email field is hidden when editing
      >
        <Input disabled={isEdit} />
      </Form.Item>

      {!isEdit && (
        <Form.Item
          label="Mật khẩu"
          name="hashedPassword"
          rules={[
            { required: true, message: "Vui lòng nhập mật khẩu" },
            { min: 6, message: "Mật khẩu phải có ít nhất 6 ký tự" },
          ]}
        >
          <Input.Password />
        </Form.Item>
      )}

      <Form.Item
        label="Ngày sinh"
        name="dateOfBirth"
        rules={[{ required: true, message: "Vui lòng chọn ngày sinh" }]}
      >
        <DatePicker format="DD/MM/YYYY" style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item
        label="Giới tính"
        name="gender"
        rules={[{ required: true, message: "Vui lòng chọn giới tính" }]}
      >
        <Select>
          <Select.Option value={Gender.MALE}>
            {GenderDisplay[Gender.MALE]}
          </Select.Option>
          <Select.Option value={Gender.FEMALE}>
            {GenderDisplay[Gender.FEMALE]}
          </Select.Option>
          <Select.Option value={Gender.OTHER}>
            {GenderDisplay[Gender.OTHER]}
          </Select.Option>
        </Select>
      </Form.Item>

      <Form.Item
        label="Số điện thoại"
        name="phoneNumber"
        rules={[
          { required: true, message: "Vui lòng nhập số điện thoại" },
          { len: 10, message: "Số điện thoại phải đủ 10 ký tự" },
          { pattern: /^\d+$/, message: "Số điện thoại chỉ được chứa số" },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Trạng thái hoạt động"
        name="active"
        valuePropName="checked"
      >
        <Switch />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" loading={loading}>
            {isEdit ? "Cập nhật" : "Tạo mới"}
          </Button>
          <Button htmlType="button" onClick={() => form.resetFields()}>
            Làm mới
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default EmployeeForm;
