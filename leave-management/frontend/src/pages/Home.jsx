import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();

  const glass = {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(20px)",
    borderRadius: "25px",
    border: "1px solid rgba(255,255,255,0.25)",
    color: "#fff",
    maxWidth: "480px",
    width: "100%",
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)),
          url("https://images.unsplash.com/photo-1497215728101-856f4ea42174")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow Effect */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          background: "rgba(255,255,255,0.08)",
          borderRadius: "50%",
          filter: "blur(120px)",
        }}
      />

      {/* Floating Circles */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -30, 0] }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
          }}
          style={{
            position: "absolute",
            width: 120,
            height: 120,
            background: "rgba(255,255,255,0.05)",
            borderRadius: "50%",
            top: `${15 + i * 15}%`,
            left: `${10 + i * 15}%`,
            filter: "blur(40px)",
          }}
        />
      ))}

      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        whileHover={{ scale: 1.03 }}
        className="p-5 text-center"
        style={{ ...glass, position: "relative", zIndex: 2 }}
      >
        {/* Rotating Logo */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          style={{ fontSize: "50px", marginBottom: "20px" }}
        >
          🏢
        </motion.div>

        <h1 className="mb-3">Leave Management System</h1>
        <p className="mb-4">
          Modern Employee Leave Tracking Platform
        </p>

        {/* Employee Button */}
        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: "0px 0px 20px rgba(255,255,255,0.6)",
          }}
          whileTap={{ scale: 0.9 }}
          className="btn btn-light w-100 mb-3"
          onClick={() => navigate("/login?role=employee")}
        >
          👤 Employee Login
        </motion.button>

        {/* Admin Button */}
        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: "0px 0px 20px rgba(255,255,255,0.6)",
          }}
          whileTap={{ scale: 0.9 }}
          className="btn btn-dark w-100"
          onClick={() => navigate("/login?role=admin")}
        >
          🔐 Admin Login
        </motion.button>
      </motion.div>
    </div>
  );
}