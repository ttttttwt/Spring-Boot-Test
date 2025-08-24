# Employee Management System

This is a React-based Employee Management System with CRUD operations.

## Features

- List all employees
- View employee details
- Create new employees
- Edit existing employees
- Delete employees

## Technologies Used

- React
- TypeScript
- React Router for navigation
- React Query for data fetching and caching
- Ant Design for UI components
- Axios for API communication
- Day.js for date formatting

## API Endpoints

The application uses the following API endpoints:

- `GET /api/employees` - Get all employees
- `GET /api/employees/{id}` - Get employee by ID
- `POST /api/employees` - Create a new employee
- `PUT /api/employees/{id}` - Update an existing employee
- `DELETE /api/employees/{id}` - Delete an employee

## Employee Entity

| Thuộc tính       | Kiểu dữ liệu    | Mô tả                               |
| ---------------- | --------------- | ----------------------------------- |
| `id`             | `Long`          | Khóa chính, tự động tăng            |
| `fullName`       | `String`        | Họ và tên (4–160 ký tự)             |
| `email`          | `String`        | Email (unique, đúng định dạng)      |
| `dateOfBirth`    | `LocalDate`     | Ngày sinh                           |
| `gender`         | `Enum`          | Giá trị: Nam, Nữ, Khác              |
| `phoneNumber`    | `String`        | Số điện thoại (đủ 10 ký tự)         |
| `active`         | `Boolean`       | Trạng thái hoạt động                |
| `hashedPassword` | `String`        | Mật khẩu đã được hash, lưu trong DB |
| `createdAt`      | `LocalDateTime` | Ngày tạo                            |
| `updatedAt`      | `LocalDateTime` | Ngày cập nhật                       |

## Setup and Running

1. Install dependencies:

   ```
   npm install
   ```

2. Start the development server:

   ```
   npm run dev
   ```

3. Build for production:
   ```
   npm run build
   ```
