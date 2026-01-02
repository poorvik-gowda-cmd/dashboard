import { motion } from "framer-motion";

export default function DashboardCard({ title, children }) {
  return (
    <motion.div
      className="card"
      whileHover={{
        rotateX: 6,
        rotateY: -6,
        scale: 1.03,
      }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      <h2>{title}</h2>
      {children}
    </motion.div>
  );
}

