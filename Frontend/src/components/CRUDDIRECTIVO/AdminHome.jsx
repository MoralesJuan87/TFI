// src/components/CRUDDIRECTIVO/AdminHome.jsx
import React from "react";
import { motion } from "framer-motion";
import { UsersThree, Books, ChartBar, Export } from "phosphor-react";
import { useNavigate } from "react-router-dom";
import "../../CSS/directivo.css";

const AdminHome = () => {
  const navigate = useNavigate();
  const cards = [
    { title: "Usuarios", icon: <UsersThree size={58} weight="duotone" />, to: "/admin/usuarios" },
    { title: "Académico", icon: <Books size={58} weight="duotone" />, to: "/admin/academico" },
    { title: "Reportes", icon: <ChartBar size={58} weight="duotone" />, to: "/admin/reportes" },
  ];

  return (
    <div className="admin-container">
      <motion.h1 className="panel-title" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
        Panel Administrativo
      </motion.h1>

      <motion.div className="panel-grid" initial="hidden" animate="show" variants={{hidden:{opacity:0}, show:{opacity:1, transition:{staggerChildren:0.15}}}}>
        {cards.map((c, i) => (
          <motion.div key={i} className="panel-card" variants={{hidden:{opacity:0,scale:0.9}, show:{opacity:1,scale:1}}}
            whileHover={{scale:1.05, boxShadow:"0 0 20px rgba(255,255,255,0.12)"}} transition={{duration:0.28}}
            onClick={() => navigate(c.to)}
          >
            <div className="icon">{c.icon}</div>
            <h2>{c.title}</h2>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default AdminHome;
export {AdminHome};