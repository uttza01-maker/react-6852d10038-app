
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import bmrIcon from "../assets/image/bmr (2).png";
function BMR() {
 
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [bmr, setBmr] = useState(null);
  const [interpretation, setInterpretation] = useState('พลังงานที่ต้องการต่อวัน');

  
  const handleCalculateBmr = (e) => {
    e.preventDefault();

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    if (w > 0 && h > 0 && a > 0) {
      let calculatedBmr;
      if (gender === 'male') {
   
        calculatedBmr = 66 + (13.7 * w) + (5 * h) - (6.8 * a);
      } else {
       
        calculatedBmr = 655 + (9.6 * w) + (1.8 * h) - (4.7 * a);
      }
      
      setBmr(calculatedBmr.toFixed(2));
      setInterpretation('คือพลังงานที่ร่างกายคุณต้องการพื้นฐาน');
    } else {
      alert('กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง');
      setBmr(null);
      setInterpretation('พลังงานที่ต้องการต่อวัน');
    }
  };

 
  const handleReset = () => {
    setWeight('');
    setHeight('');
    setAge('');
    setGender('male');
    setBmr(null);
    setInterpretation('พลังงานที่ต้องการต่อวัน');
  };

  return (
    <div className="bmi-page-container"> 
      <form className="bmi-card" onSubmit={handleCalculateBmr}>
        <img src={bmrIcon} alt="BMR Icon" className="bmi-icon" />
        <h2>BMR Calculator</h2>
        <p>คำนวณ BMR</p>

 
        <div className="input-group">
          <label htmlFor="weight">ป้อนน้ำหนัก (กิโลกรัม)</label>
          <input
            type="number" id="weight" value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="เช่น 65" required
          />
        </div>

       
        <div className="input-group">
          <label htmlFor="height">ป้อนส่วนสูง (เซนติเมตร)</label>
          <input
            type="number" id="height" value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="เช่น 170" required
          />
        </div>

       
        <div className="input-group">
          <label htmlFor="age">ป้อนอายุ (ปี)</label>
          <input
            type="number" id="age" value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="เช่น 25" required
          />
        </div>

     
        <div className="input-group">
          <label>เพศ</label>
          <div className="gender-options">
            <input 
              type="radio" id="male" name="gender" 
              value="male" checked={gender === 'male'}
              onChange={(e) => setGender(e.target.value)}
            />
            <label htmlFor="male" className="radio-label">ชาย</label>
            
            <input 
              type="radio" id="female" name="gender" 
              value="female" checked={gender === 'female'}
              onChange={(e) => setGender(e.target.value)}
            />
            <label htmlFor="female" className="radio-label">หญิง</label>
          </div>
        </div>

        
        <button type="submit" className="btn btn-primary">
          คำนวณ BMR
        </button>
        
        <button type="button" className="btn btn-danger" onClick={handleReset}>
          รีเซ็ต
        </button>

      
        <div className="result-display">
          ค่า BMR ที่คำนวณได้: <strong>{bmr ? bmr : '0.00'}</strong>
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

export default BMR;