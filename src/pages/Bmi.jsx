// src/pages/Bmi.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css"; 
import bmiIcon from "../assets/image/bmi (3).png";


function Bmi() {
  
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null); 
  const [interpretation, setInterpretation] = useState('ผลลัพธ์น้ำหนัก');

 
  const getBmiInterpretation = (bmiValue) => {
    if (bmiValue < 18.5) {
      return 'น้ำหนักน้อย / ผอม';
    } else if (bmiValue >= 18.5 && bmiValue <= 22.9) {
      return 'ปกติ (สุขภาพดี)';
    } else if (bmiValue >= 23 && bmiValue <= 24.9) {
      return 'ท้วม / น้ำหนักเกิน';
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
      return 'อ้วน (ระดับ 1)';
    } else if (bmiValue >= 30) {
      return 'อ้วนมาก (ระดับ 2)';
    }
    return 'ผลลัพธ์น้ำหนัก';
  };

  
  const handleCalculateBmi = (e) => {
    e.preventDefault(); 

    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (w > 0 && h > 0) {
      const heightInMeters = h / 100;
      const calculatedBmi = w / (heightInMeters * heightInMeters);
      
      setBmi(calculatedBmi.toFixed(2));
      setInterpretation(getBmiInterpretation(calculatedBmi)); 
    } else {
      alert('กรุณาป้อนน้ำหนักและส่วนสูงให้ถูกต้อง');
      setBmi(null);
      setInterpretation('ผลลัพธ์น้ำหนัก');
    }
  };

  
  const handleReset = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setInterpretation('ผลลัพธ์น้ำหนัก');
  };

  return (
    
    <div className="bmi-page-container">
      <form className="bmi-card" onSubmit={handleCalculateBmi}>
        <img src={bmiIcon} alt="BMI Icon" className="bmi-icon" />
        <h2>BMI Calculator</h2>
        <p>คำนวณ BMI</p>

    
        <div className="input-group">
          <label htmlFor="weight">ป้อนน้ำหนัก (กิโลกรัม)</label>
          <input
            type="number"
            id="weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="เช่น 65"
            required
          />
        </div>

        
        <div className="input-group">
          <label htmlFor="height">ป้อนส่วนสูง (เซนติเมตร)</label>
          <input
            type="number"
            id="height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="เช่น 170"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          คำนวณ BMI
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          รีเซ็ต
        </button>

      
        <div className="result-display">
          ค่า BMI ที่คำนวณได้: <strong>{bmi ? bmi : '0.00'}</strong>
        </div>

        <div className="result-interpretation">
          {interpretation}
        </div>
      </form>

     
      <Link to="/" className="back-link">
        &larr; กลับหน้าหลัก
      </Link>
    </div>
  );
}

export default Bmi;