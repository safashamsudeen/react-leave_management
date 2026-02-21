import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const register = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/auth/register", {
        name,
        email,
        password,
        role,
      });

      alert("User created successfully!");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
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
    minWidth: "360px",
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
      {/* Floating Background Shapes */}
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

      {/* Animated Register Card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="p-5 text-center"
        style={{ ...glass, position: "relative", zIndex: 2 }}
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="mb-4">Create Account</h2>

        <motion.input
          whileFocus={{ scale: 1.03 }}
          type="text"
          placeholder="Full Name"
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <motion.select
          whileFocus={{ scale: 1.03 }}
          className="form-control mb-4"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </motion.select>

        <motion.button
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.9 }}
          onClick={register}
          className="btn btn-light w-100 mb-3"
          disabled={loading}
        >
          {loading ? "Creating..." : "Register"}
        </motion.button>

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

export default Register;