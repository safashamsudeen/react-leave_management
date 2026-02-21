import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Detect role from URL
  const params = new URLSearchParams(location.search);
  const roleFromURL = params.get("role");

  // Auto redirect if already logged in
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user"));
    if (stored) {
      if (stored.role === "admin") navigate("/admin");
      else navigate("/employee-dashboard");
    }
  }, []);

  const login = async () => {
    if (!email || !password) {
      alert("Enter email & password");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:5000/auth/login", {
        email,
        password,
      });

      const user = res.data;

      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") navigate("/admin");
      else navigate("/employee-dashboard");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const glass = {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(18px)",
    borderRadius: "25px",
    border: "1px solid rgba(255,255,255,0.25)",
    color: "#fff",
    minWidth: "350px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, rgba(102,126,234,0.8), rgba(118,75,162,0.8)), url('https://images.unsplash.com/photo-1497215728101-856f4ea42174')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Floating Shapes */}
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        style={{
          position: "absolute",
          width: 250,
          height: 250,
          background: "rgba(255,255,255,0.05)",
          borderRadius: "50%",
          top: "10%",
          left: "10%",
          filter: "blur(40px)",
        }}
      />

      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{
          position: "absolute",
          width: 200,
          height: 200,
          background: "rgba(255,255,255,0.05)",
          borderRadius: "50%",
          bottom: "10%",
          right: "10%",
          filter: "blur(40px)",
        }}
      />

      {/* Animated Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="p-5 text-center"
        style={{ ...glass, position: "relative", zIndex: 2 }}
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="mb-3">
          {roleFromURL === "admin" ? "Admin Login 🔐" : "Employee Login 👤"}
        </h2>

        <motion.input
          whileFocus={{ scale: 1.03 }}
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <motion.input
          whileFocus={{ scale: 1.03 }}
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <motion.button
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.9 }}
          onClick={login}
          className="btn btn-light w-100 mb-3"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </motion.button>

        <p>
          <span
            style={{ cursor: "pointer" }}
            className="text-info"
            onClick={() => navigate("/forgot")}
          >
            Forgot Password?
          </span>
        </p>

        <p>
          No account?{" "}
          <span
            style={{ cursor: "pointer" }}
            className="text-warning"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>

        <hr />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          className="btn btn-outline-light w-100"
          onClick={() => navigate("/")}
        >
          ⬅ Back Home
        </motion.button>
      </motion.div>
    </div>
  );
}

export default Login;