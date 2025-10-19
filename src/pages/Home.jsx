import React from 'react';
import { Link } from 'react-router-dom'; 

// 👇 แก้ไข Path ทั้งหมดตรงนี้
import "../App.css"; 
import CalculatorCard from "../CalculatorCard"; 
import headerIcon from '../assets/image/logo (4).png';
import bmiIcon from '../assets/image/bmi (3).png';
import bmrIcon from '../assets/image/bmr (2).png';
import carIcon from '../assets/image/car (2).png';

function Home() {
  return (
    <div className="app-container">
     
      <header className="app-header">
        <img src={headerIcon} alt="Calculator Icon" className="header-icon" />
        <h1>เครื่องมือคำนวณออนไลน์</h1>
        <p>เลือกรายการคำnวณที่คุณต้องการจากรายการด้านล่าง</p>
      </header>

      <main className="card-container">
        <Link to="/bmi" className="card-link">
          <CalculatorCard
            icon={bmiIcon}
            title="BMI (ดัชนีมวลกาย)"
            description="คำนวณว่าน้ำหนักของคุณเหมาะสมกับส่วนสูงหรือไม่"
          />
        </Link>
        <Link to="/bmr" className="card-link">
          <CalculatorCard
            icon={bmrIcon}
            title="BMR (อัตราการเผาผลาญ)"
            description="คำนวณพลังงานที่ร่างกายต้องการในแต่ละวัน"
          />
        </Link>
        <Link to="/car" className="card-link">
          <CalculatorCard
            icon={carIcon}
            title="การผ่อนชำระรถยนต์"
            description="คำนวณยอดผ่อนและดอกเบี้ยรถยนต์"
          />
        </Link>
      </main>
    </div>
  );
}

export default Home;