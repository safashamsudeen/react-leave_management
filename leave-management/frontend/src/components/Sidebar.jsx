import React from "react";
import { useNavigate } from "react-router-dom";

function Sidebar({ user }) {
  const navigate = useNavigate();

  return (
    <div style={{ width: "220px", position: "fixed", top: 0, left: 0, height: "100vh", backgroundColor: "#343a40", color: "#fff", padding: "20px" }}>
      <h5>{user?.name}</h5>
      <small>{user?.role}</small>
      <hr style={{ borderColor: "#6c757d" }} />
      {user?.role === "admin" ? (
        <>
          <p style={{ cursor: "pointer" }} onClick={() => navigate("/admin")}>📝 Leave Requests</p>
          <p style={{ cursor: "pointer" }} onClick={() => navigate("/admin/users")}>👥 Manage Users</p>
          <p style={{ cursor: "pointer" }} onClick={() => navigate("/admin/reports")}>📊 Reports</p>
        </>
      ) : (
        <>
          <p style={{ cursor: "pointer" }} onClick={() => navigate("/employee-dashboard")}>🏠 My Leaves</p>
          <p style={{ cursor: "pointer" }} onClick={() => navigate("/employee/request")}>📝 Request Leave</p>
        </>
      )}
    </div>
  );
}

export default Sidebar;