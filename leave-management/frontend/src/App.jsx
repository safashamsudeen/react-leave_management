import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import EmployeeDashboard from "./pages/EmployeeDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Home from "./pages/Home.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

    <Route path="/" element={<Home />} />   {/* ⭐ HOME FIRST */}
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/forgot" element={<ForgotPassword />} />


        {/* Employee */}
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
        <Route path="/employee/request" element={<EmployeeDashboard />} /> {/* same component */}

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminDashboard />} /> {/* optional future */}
        <Route path="/admin/reports" element={<AdminDashboard />} /> {/* optional future */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
