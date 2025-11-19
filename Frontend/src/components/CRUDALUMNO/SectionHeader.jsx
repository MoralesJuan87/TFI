import React from "react";
import "../../CSS/alumno.css";

const SectionHeader = ({ title, actions }) => (
  <div className="section-header">
    <h2>{title}</h2>
    <div className="section-actions">{actions}</div>
  </div>
);

export default SectionHeader;
