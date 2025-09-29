import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">FracCalc</div>
      <ul className={`nav-links ${open ? "active" : ""}`}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/fraction">Fraction</Link></li>
        <li><Link to="/decimal">Decimal</Link></li>
        <li><Link to="/comparison">Comparison</Link></li>
        <li><Link to="/login">Login/Signup</Link></li>
      </ul>
      <div className="burger" onClick={() => setOpen(!open)}>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </nav>
  );
};

export default Navbar;
