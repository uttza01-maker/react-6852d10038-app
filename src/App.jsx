import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; 


import Home from './pages/Home';
import Bmi from './pages/Bmi';
import BMR from './pages/BMR'; 
import Car from './pages/Car';

function App() {
  return (
    
    <BrowserRouter> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<Bmi />} />
        <Route path="/bmr" element={<BMR />} />
        <Route path="/car" element={<Car />} />
      </Routes>
    </BrowserRouter> 
  );
}
export default App;