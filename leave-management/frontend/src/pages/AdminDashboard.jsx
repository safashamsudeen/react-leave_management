import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminDashboard() {
  const user =
    JSON.parse(localStorage.getItem("user")) || { name: "Admin", role: "admin" };

  const [section, setSection] = useState("home");
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);

  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
  });

  useEffect(() => {
    fetchEmployees();
    fetchLeaves();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setEmployees(res.data);
  };

  const fetchLeaves = async () => {
    const res = await axios.get("http://localhost:5000/leaves");
    setLeaves(res.data);
  };

  const addEmployee = async () => {
    if (!newEmployee.name || !newEmployee.email || !newEmployee.password)
      return alert("Fill all fields");

    await axios.post("http://localhost:5000/auth/register", newEmployee);
    setNewEmployee({ name: "", email: "", password: "", role: "employee" });
    fetchEmployees();
    setSection("employees");
  };

  const updateLeave = async (id, status, remarks) => {
    await axios.put(`http://localhost:5000/leaves/${id}`, { status, remarks });
    fetchLeaves();
  };

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const glass = {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(16px)",
    borderRadius: "16px",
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
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(12px)",
          color: "#fff",
        }}
      >
        <h5>{user.name}</h5>
        <small>{user.role}</small>
        <hr />

        <p style={{ cursor: "pointer" }} onClick={() => setSection("home")}>
          🏠 Home
        </p>
        <p style={{ cursor: "pointer" }} onClick={() => setSection("employees")}>
          👥 Employees
        </p>
        <p style={{ cursor: "pointer" }} onClick={() => setSection("add")}>
          ➕ Add Employee
        </p>
        <p style={{ cursor: "pointer" }} onClick={() => setSection("leaves")}>
          📝 Leave Requests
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

      {/* ⭐ Content Area */}
      <div className="flex-grow-1 p-4" style={{ backdropFilter: "blur(6px)" }}>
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
              <div>
                <div className="p-4 shadow mb-4" style={glass}>
                  <h2>Welcome Admin 👑</h2>
                  <p>Use the sidebar to manage employees and leave requests.</p>
                </div>

                <div className="row">
                  {[
                    { title: "Total Employees", value: employees.length },
                    { title: "Total Leaves", value: leaves.length },
                    {
                      title: "Pending Leaves",
                      value: leaves.filter(
                        (l) => l.status === "Pending"
                      ).length,
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="col-md-4 mb-3"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <div className="p-3 text-center shadow" style={glass}>
                        <h6>{item.title}</h6>
                        <h3>{item.value}</h3>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ADD EMPLOYEE */}
            {section === "add" && (
              <div className="p-4 shadow" style={glass}>
                <h3>Add Employee</h3>

                <input
                  className="form-control bg-transparent text-white border-light mb-2"
                  placeholder="Name"
                  value={newEmployee.name}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, name: e.target.value })
                  }
                />

                <input
                  className="form-control bg-transparent text-white border-light mb-2"
                  placeholder="Email"
                  value={newEmployee.email}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, email: e.target.value })
                  }
                />

                <input
                  type="password"
                  className="form-control bg-transparent text-white border-light mb-3"
                  placeholder="Password"
                  value={newEmployee.password}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, password: e.target.value })
                  }
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  className="btn btn-primary"
                  onClick={addEmployee}
                >
                  Add Employee
                </motion.button>
              </div>
            )}

            {/* EMPLOYEES */}
            {section === "employees" && (
              <div className="p-4 shadow" style={glass}>
                <h3>Employees</h3>
                <table className="table table-hover text-white mt-3">
                  <tbody>
                    {employees.map((emp) => (
                      <tr key={emp._id}>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* LEAVES */}
            {section === "leaves" && (
              <div className="p-4 shadow" style={glass}>
                <h3>Leave Requests</h3>
                <table className="table table-hover text-white">
                  <tbody>
                    {leaves.map((leave) => (
                      <tr key={leave._id}>
                        <td>{leave.employeeName}</td>
                        <td>{leave.reason}</td>
                        <td>{leave.status}</td>
                        <td>
                          {leave.status === "Pending" && (
                            <>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="btn btn-success btn-sm me-2"
                                onClick={() =>
                                  updateLeave(
                                    leave._id,
                                    "Approved",
                                    "OK"
                                  )
                                }
                              >
                                Approve
                              </motion.button>

                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="btn btn-danger btn-sm"
                                onClick={() => {
                                  const r = prompt("Reject reason");
                                  if (r)
                                    updateLeave(
                                      leave._id,
                                      "Rejected",
                                      r
                                    );
                                }}
                              >
                                Reject
                              </motion.button>
                            </>
                          )}
                        </td>
                      </tr>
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