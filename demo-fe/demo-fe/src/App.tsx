import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Layout, Typography } from "antd";
import EmployeeListPage from "./pages/EmployeeListPage";
import EmployeeDetailPage from "./pages/EmployeeDetailPage";
import CreateEmployeePage from "./pages/CreateEmployeePage";
import EditEmployeePage from "./pages/EditEmployeePage";
import "./App.css";

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Layout className="layout">
          <Header className="header">
            <Title level={3} style={{ color: "white", margin: 0 }}>
              Employee Management System
            </Title>
          </Header>
          <Content className="content">
            <Routes>
              <Route path="/employees" element={<EmployeeListPage />} />
              <Route path="/employees/:id" element={<EmployeeDetailPage />} />
              <Route
                path="/employees/create"
                element={<CreateEmployeePage />}
              />
              <Route
                path="/employees/edit/:id"
                element={<EditEmployeePage />}
              />
              <Route path="/" element={<Navigate to="/employees" replace />} />
            </Routes>
          </Content>
          <Footer style={{ textAlign: "center" }}>
            Employee Management System ©{new Date().getFullYear()}
          </Footer>
        </Layout>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
