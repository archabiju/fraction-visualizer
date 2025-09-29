import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import './styles/App.css'; 
import FractionOperations from "./pages/FractionOperations";
import DecimalConversion from "./pages/DecimalConversion";
import Comparison from "./pages/Comparison";
import LoginSignup from "./pages/LoginSignup";
const handleAddFractions = async (num1, den1, num2, den2) => {
  try {
    const res = await fetch("https://fraction-visualizer-1.onrender.com/api/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ num1, den1, num2, den2 }),
    });

    const data = await res.json();
    console.log("Result:", data);
  } catch (error) {
    console.error("Error connecting to backend:", error);
  }
};

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Fraction" element={<FractionOperations />} />
        <Route path="/Decimal" element={<DecimalConversion />} />
        <Route path="/Comparison" element={<Comparison />} />
        <Route path="/Login" element={<LoginSignup />} />
      </Routes>
    </Router>
  );
}

export default App;
