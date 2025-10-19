import React from 'react';
import './App.css'; // เราจะใช้ CSS ไฟล์เดียวกับ App.jsx เพื่อความง่าย

function CalculatorCard({ icon, title, description }) {
  return (
    <div className="calc-card">
      <img src={icon} alt={title} className="card-icon" />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default CalculatorCard;