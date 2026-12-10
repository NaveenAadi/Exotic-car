import React, { useState } from "react";
import { Link } from "react-router-dom";

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <button
        type="button"
        className="nav-toggle"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>
      <div id="primary-navigation" className={`nav-links ${open ? "open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>
          Home
        </Link>
        <Link to="/#fleet" onClick={() => setOpen(false)}>
          Fleet
        </Link>
        <Link to="/about" onClick={() => setOpen(false)}>
          About Us
        </Link>
        <Link to="/info/conditions" onClick={() => setOpen(false)}>
          Rental Conditions
        </Link>
        <Link to="/register" onClick={() => setOpen(false)}>
          Register
        </Link>
        <Link to="/contact" onClick={() => setOpen(false)}>
          Contact Us
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;
