import { useNavigate } from "react-router-dom";

function Navbar({ user }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav style={{ height: "60px", marginLeft: "220px", backgroundColor: "#343a40", color: "white", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>
      <span>{user?.role === "admin" ? "Admin Dashboard" : "Employee Dashboard"}</span>
      <button onClick={logout} style={{ backgroundColor: "#6c757d", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px" }}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;