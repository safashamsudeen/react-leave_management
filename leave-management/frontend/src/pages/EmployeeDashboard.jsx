import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

export default function EmployeeDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [section, setSection] = useState("home");
  const [leaves, setLeaves] = useState([]);
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (!user) window.location.href = "/login";
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    const res = await axios.get(`http://localhost:5000/leaves/${user._id}`);
    setLeaves(res.data);
  };

  const submitLeave = async () => {
    if (!reason) return alert("Enter reason");

    await axios.post("http://localhost:5000/leaves", {
      employeeId: user._id,
      employeeName: user.name,
      reason,
    });

    setReason("");
    fetchLeaves();
  };

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const glass = {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(14px)",
    borderRadius: "15px",
    border: "1px solid rgba(255,255,255,0.25)",
    color: "#fff",
    boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
  };

  return (
    <div
      className="d-flex"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1497215728101-856f4ea42174')",
        backgroundSize: "cover",
      }}
    >
      {/* ⭐ Animated Sidebar */}
      <motion.div
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          width: 240,
          padding: 20,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(10px)",
          color: "#fff",
        }}
      >
        <h5>{user?.name}</h5>
        <small>{user?.role}</small>
        <hr />

        <p style={{ cursor: "pointer" }} onClick={() => setSection("home")}>
          🏠 Home
        </p>
        <p style={{ cursor: "pointer" }} onClick={() => setSection("request")}>
          📝 Request Leave
        </p>
        <p style={{ cursor: "pointer" }} onClick={() => setSection("history")}>
          📋 My Leaves
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          className="btn btn-danger w-100 mt-3"
          onClick={logout}
        >
          Logout
        </motion.button>
      </motion.div>

      {/* ⭐ Content */}
      <div className="flex-grow-1 p-4" style={{ backdropFilter: "blur(5px)" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={section}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* HOME */}
            {section === "home" && (
              <motion.div
                style={glass}
                className="p-4 shadow"
                whileHover={{ scale: 1.02 }}
              >
                <h2>Welcome {user?.name} 👋</h2>
                <p>This is your employee dashboard.</p>

                <hr />

                <h5>Your Details</h5>
                <p>
                  <b>Name:</b> {user?.name}
                </p>
                <p>
                  <b>Email:</b> {user?.email}
                </p>
                <p>
                  <b>Role:</b> {user?.role}
                </p>
              </motion.div>
            )}

            {/* REQUEST LEAVE */}
            {section === "request" && (
              <div className="p-4 shadow" style={glass}>
                <h3>Request Leave</h3>

                <textarea
                  className="form-control bg-transparent text-white border-light"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows="4"
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  className="btn btn-primary mt-3"
                  onClick={submitLeave}
                >
                  Submit
                </motion.button>
              </div>
            )}

            {/* HISTORY */}
            {section === "history" && (
              <div className="p-4 shadow" style={glass}>
                <h3>My Leaves</h3>

                <table className="table text-white mt-3">
                  <tbody>
                    {leaves.map((l) => (
                      <motion.tr
                        key={l._id}
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <td>{l.reason}</td>
                        <td>{l.status}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}