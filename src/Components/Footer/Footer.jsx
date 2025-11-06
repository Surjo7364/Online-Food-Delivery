import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer" id='footer'>
      <div className="footer-container">

        {/* Left Section - Logo and About */}
        <div className="footer-left">
          <h2 className="footer-logo">logo</h2>
          <p className="footer-desc">
            Delicious meals, fast delivery, and a seamless experience — all in one place.
          </p>
          <div className="footer-socials">
            <img src={assets.facebook_icon} alt="Facebook" />
            <img src={assets.instagram_icon} alt="Instagram" />
            <img src={assets.twitter_icon} alt="Twitter" />
          </div>
        </div>

        {/* Middle Section - Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/menu">Menu</NavLink></li>
            <li><NavLink to="/mobile-app">Download App</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </div>

        {/* Right Section - Contact Info */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: support@foodapp.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: Kolkata, India</p>
        </div>
      </div>

      <hr />
      <p className="footer-bottom">
        © {new Date().getFullYear()} FoodApp. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
