import React from 'react';
import './Footer.css';

function Footer() {
  return (
    
    <footer className="footer">
        <h1>Contact Us</h1>
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/logo-1.png" alt="Logo" className="footer-logo" />
          <p>Where Style Meets Comfort.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/profile">Products</a></li>
            <li><a href="/login">Login</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: affanaffan8599@gmail.com</p>
          <p>Phone: +(91)-8074498676</p>
          <div className="social-icons">
            <a href="https://www.instagram.com/affan_destroyer/"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Super KICKS. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
