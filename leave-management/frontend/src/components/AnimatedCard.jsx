import { motion } from "framer-motion";

export default function AnimatedCard({ children }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 200 }}
      style={{
        padding: "20px",
        borderRadius: "15px",
        background: "#ffffff",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      }}
    >
      {children}
    </motion.div>
  );
}