import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// 1. import CSS (ต้องถอยหลัง 1 ชั้น)
import '../App.css'; 

// 2. import รูป carIcon (ต้องถอยหลัง 1 ชั้น)
import carIcon from '../assets/image/car (2).png';

function Car() {
  // สร้าง State สำหรับเก็บค่าทั้งหมด
  const [carPrice, setCarPrice] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [downPaymentPercent, setDownPaymentPercent] = useState('15'); // % เงินดาวน์
  const [loanTermMonths, setLoanTermMonths] = useState('24'); // จำนวนเดือน
  const [monthlyPayment, setMonthlyPayment] = useState(null); // ค่างวดต่อเดือน

  // ฟังก์ชันคำนวณค่างวดรถ
  const handleCalculatePayment = (e) => {
    e.preventDefault();

    const P = parseFloat(carPrice); // ราคารถ
    const r_percent = parseFloat(interestRate); // ดอกเบี้ยต่อปี (%)
    const down_percent = parseFloat(downPaymentPercent); // เงินดาวน์ (%)
    const n = parseInt(loanTermMonths); // จำนวนเดือน

    if (P > 0 && r_percent >= 0 && down_percent >= 0 && n > 0) {
      // 1. คำนวณเงินดาวน์ (บาท)
      const downPaymentAmount = P * (down_percent / 100);
      // 2. คำนวณยอดจัดไฟแนนซ์ (ยอดกู้)
      const loanAmount = P - downPaymentAmount;
      
      let calculatedPayment;

      // 3. คำนวณดอกเบี้ย (กรณีดอกเบี้ย 0%)
      if (r_percent === 0) {
        calculatedPayment = loanAmount / n;
      } else {
        // 4. คำนวณดอกเบี้ย (สูตรปกติ)
        // r = อัตราดอกเบี้ยต่อเดือน
        const r_monthly = (r_percent / 100) / 12; 
        
        // สูตรคำนวณค่างวด: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ]
        calculatedPayment = 
          (loanAmount * (r_monthly * Math.pow(1 + r_monthly, n))) / 
          (Math.pow(1 + r_monthly, n) - 1);
      }
      
      setMonthlyPayment(calculatedPayment.toFixed(2));
    } else {
      alert('กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง');
      setMonthlyPayment(null);
    }
  };

  // ฟังก์ชันสำหรับปุ่ม "ล้างข้อมูล" (ในรูปเป็นสีเทา)
  const handleReset = () => {
    setCarPrice('');
    setInterestRate('');
    setDownPaymentPercent('15');
    setLoanTermMonths('24');
    setMonthlyPayment(null);
  };

  return (
    // ใช้ className ชุดเดียวกับ Bmi/Bmr
    <div className="bmi-page-container"> 
      <form className="bmi-card" onSubmit={handleCalculatePayment}>
        <img src={carIcon} alt="Car Icon" className="bmi-icon" />
        <h2>Car Installment Calculator</h2>
        <p>คำนวณ Car Installment</p>

        {/* --- ราคารถ --- */}
        <div className="input-group">
          <label htmlFor="carPrice">ราคารถ (บาท)</label>
          <input
            type="number" id="carPrice" value={carPrice}
            onChange={(e) => setCarPrice(e.target.value)}
            placeholder="เช่น 800000" required
          />
        </div>

        {/* --- ดอกเบี้ย --- */}
        <div className="input-group">
          <label htmlFor="interestRate">ดอกเบี้ยต่อปี (%)</label>
          <input
            type="number" id="interestRate" value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            placeholder="เช่น 2.5" required step="0.01"
          />
        </div>

        {/* --- เงินดาวน์ (%) --- */}
        <div className="input-group">
          <label>เงินดาวน์ (%)</label>
          {/* ใช้ className "gender-options" จาก BMR มาจัดสไตล์ได้เลย */}
          <div className="gender-options">
            {['15', '20', '25', '35'].map((percent) => (
              <React.Fragment key={percent}>
                <input 
                  type="radio" id={`down${percent}`} name="downPayment" 
                  value={percent} checked={downPaymentPercent === percent}
                  onChange={(e) => setDownPaymentPercent(e.target.value)}
                />
                <label htmlFor={`down${percent}`} className="radio-label">{percent}%</label>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* --- จำนวนเดือน --- */}
        <div className="input-group">
          <label htmlFor="loanTerm">จำนวนเดือนที่ผ่อน</label>
          <select 
            id="loanTerm" 
            value={loanTermMonths} 
            onChange={(e) => setLoanTermMonths(e.target.value)}
          >
            <option value="24">24 เดือน (2 ปี)</option>
            <option value="36">36 เดือน (3 ปี)</option>
            <option value="48">48 เดือน (4 ปี)</option>
            <option value="60">60 เดือน (5 ปี)</option>
            <option value="72">72 เดือน (6 ปี)</option>
          </select>
        </div>

        {/* --- ปุ่มต่างๆ --- */}
        <button type="submit" className="btn btn-primary">
          คำนวณ
        </button>
        {/* ในรูปเป็นปุ่มสีเทา (btn-secondary) */}
        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          ล้างข้อมูล
        </button>

        {/* --- ส่วนแสดงผลลัพธ์ --- */}
        <div className="result-display">
          ผ่อนชำระงวดละ: <strong>{monthlyPayment ? monthlyPayment : '0.00'} บาท</strong>
        </div>

      </form>

      <Link to="/" className="back-link">
        &larr; กลับหน้าหลัก
      </Link>
    </div>
  );
}

export default Car;