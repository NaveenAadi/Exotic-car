import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section footer-about">
          <h3>About ExoticCars</h3>
          <p>
            Find everyday cars, capable SUVs and premium drives for your next
            journey. Every rental request is handled personally.
          </p>
        </div>

        <div className="footer-section">
          <h3>Customer Care</h3>
          <ul>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/info/booking">How Booking Works</Link></li>
            <li><Link to="/info/conditions">Rental Conditions</Link></li>
            <li><Link to="/info/faq">Frequently Asked Questions</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Information</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/#fleet">Browse the Fleet</Link></li>
            <li><Link to="/info/privacy">Privacy Information</Link></li>
            <li><Link to="/info/conditions">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Naveen Haider (Owner)</h3>
          <address>
            Phone: <a href="tel:+923064436766">03064436766</a>
            <br />
            WhatsApp:{" "}
            <a href="https://wa.me/923064436766" target="_blank" rel="noopener noreferrer">
              03064436766
            </a>
            <br />
            Email:{" "}
            <a href="mailto:naveenhaier969@gmail.com">
              naveenhaier969@gmail.com
            </a>
          </address>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ExoticCars. Availability and rates are confirmed by the owner.</p>
      </div>
    </footer>
  );
}

export default Footer;
