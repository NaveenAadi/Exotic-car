import React from "react";

function Header() {
  return (
    <header className="site-header">
      <img
        src={`${process.env.PUBLIC_URL}/logo.jpg`}
        alt="ExoticCars Logo"
        className="logo"
      />
      <div className="brand-copy">
        <h1>ExoticCars</h1>
        <span>Premium drives. Personal service.</span>
      </div>
    </header>
  );
}

export default Header;
