import React, { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import './Hero.css';
import Footer from '../Footer/Footer';

function Hero() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hideNavbar, setHideNavbar] = useState(false);

  // Show/hide video when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.3 }
    );
    if (videoRef.current) observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  // Detect scroll direction for navbar
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setHideNavbar(true); // scrolling down
      } else {
        setHideNavbar(false); // scrolling up
      }
      lastScrollY = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Navbar with dynamic hide/show class */}
      <header className={`hero-navbar ${hideNavbar ? 'hide-navbar' : ''}`}>
        <div className="navbar-left">
          <img src="/logo-1.png" alt="Logo" className="hero-logo"/>
        </div>
        <div className="navbar-right">
          <div className="dropdown">
            <button className="hero-btn">Sign In</button>
            <div className="dropdown-content">
              <button onClick={() => navigate('/login')}>User Login</button>
              <button onClick={() => navigate('/alogin')}>Admin Login</button>
            </div>
          </div>
          <div className="dropdown">
            <button className="hero-btn secondary">Sign Up</button>
            <div className="dropdown-content">
              <button onClick={() => navigate('/signup')}>User Signup</button>
              <button onClick={() => navigate('/asignup')}>Admin Signup</button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Step into Style</h1>
          <p className="hero-subtitle">Discover the freshest sneaker drops & timeless classics</p>
        </div>
        <div className="hero-image">
          <img
            src="/jordans.png"
            alt="Sneaker"
            className="sneaker-image"
          />
        </div>
      </section>

      {/* Video section */}
      <section ref={videoRef} className={`video-section ${isVisible ? 'visible' : ''}`}>
        <video className="background-video" autoPlay loop muted controls playsInline>
          <source src="/sneakers.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </section>
      {/* Full-screen image background with button */}
      {/* New Arrivals Section */}
<section className="new-arrival-section">
  <div className="new-arrival-container">
    {/* Left Box - Sneaker Image */}
    <div className="arrival-image-box">
      <img src="/newbalance-bg.jpg" alt="New Arrival" />
    </div>

    {/* Right Box - Product Description */}
    <div className="arrival-description-box">
      <h2 className="arrival-heading">🔥 New Arrivals🔥</h2>
      <p className="arrival-text">
        Elevate your street style with the all-new <strong>New Balance</strong>. Designed for those who move bold and live louder. Limited Edition. Unmatched comfort.
      </p>
      <button className="explore-btn" onClick={() => navigate('/profile')}>
        Shop Now
      </button>
    </div>
  </div>
</section>

<section className="product-video-section">
  <video className="product-background-video" autoPlay loop muted controls playsInline>
    <source src="/explore-products.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Button on top of video */}
  <div className="product-video-overlay">
    <button className="explore-btn center-btn" onClick={() => navigate('/profile')}>
      Explore Our Products
    </button>
  </div>
</section>
<Footer/>




    </>
  );
}

export default Hero;
