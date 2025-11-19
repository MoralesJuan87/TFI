import React from "react";
import { motion } from "framer-motion";
import "../../src/CSS/alumno.css";

const Card = ({ title, content, icon, actions }) => {
  return (
    <motion.div
      className="card"
      whileHover={{ scale: 1.05, boxShadow: "0 12px 24px rgba(0,0,0,0.5)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="card-header">
        {icon && <span className="card-icon">{icon}</span>}
        <h3>{title}</h3>
      </div>
      <div className="card-content">{content}</div>
      {actions && <div className="card-actions">{actions}</div>}
    </motion.div>
  );
};

export default Card;
