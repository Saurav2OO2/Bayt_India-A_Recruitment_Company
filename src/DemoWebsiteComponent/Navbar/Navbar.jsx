import React, { useState } from 'react';
import './Navbar.css';
import RegButton from './RegButton';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    if (window.innerWidth <= 768) { // mobile breakpoint
      setIsMenuOpen(false);
    }
  };

  const handleDropdownClick = (dropdownName) => {
    if (window.innerWidth <= 768) {
      setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          {/* ⚠️ Updated: use 'to' instead of 'href' */}
          <Link to="/">
            <img src="https://play-lh.googleusercontent.com/Lcxfpp51egz8H8wbqsCAoQtqfdh4yAyJBsXeVQQLHV4uNOjXwm02K6kZSZkC6rDDvCt2SbSrvCA4F-uiauaEv4s" />
          </Link>
        </div>

        {/* Navigation Links */}
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className={`navbar-item dropdown ${openDropdown === 'national' ? 'open' : ''}`}>
            <Link
              to="#national"
              className="navbar-link"
              onClick={() => handleDropdownClick('national')}
            >
              National <span className="dropdown-arrow">▼</span>
            </Link>
            <ul className="dropdown-menu">
              <li><Link to="/creative-transcription" onClick={closeMenu}>Creative Transcription</Link></li>
              <li><Link to="/enrollment-planner" onClick={closeMenu}>Enrolment Planner</Link></li>
              <li><Link to="/career-enhancement" onClick={closeMenu}>Career Enhancement</Link></li>
              <li><Link to="/priority-applicant" onClick={closeMenu}>Executive Applicant</Link></li>
            </ul>
          </li>

          <li className={`navbar-item dropdown ${openDropdown === 'global' ? 'open' : ''}`}>
            <Link
              to="#global"
              className="navbar-link"
              onClick={() => handleDropdownClick('global')}
            >
              Global <span className="dropdown-arrow">▼</span>
            </Link>
            <ul className="dropdown-menu">
              <li><Link to="/referral-transfer" onClick={closeMenu}>Referral Transfer</Link></li>
              <li><Link to="/employment-pathway" onClick={closeMenu}>Employment Pathway</Link></li>
              <li><Link to="/featured-profile" onClick={closeMenu}>Featured Profile</Link></li>
              <li><Link to="/career-booster" onClick={closeMenu}>Career Booster</Link></li>
            </ul>
          </li>

          <li className={`navbar-item dropdown ${openDropdown === 'validation' ? 'open' : ''}`}>
            <Link
              to="#validation"
              className="navbar-link"
              onClick={() => handleDropdownClick('validation')}
            >
              Validation <span className="dropdown-arrow">▼</span>
            </Link>
            <ul className="dropdown-menu">
              <li><Link to="/education-verification" onClick={closeMenu}>Education Verification</Link></li>
              <li><Link to="/current-employment" onClick={closeMenu}>Current Employment</Link></li>
              <li><Link to="/previous-employment" onClick={closeMenu}>Previous Employment</Link></li>
              <li><Link to="/background-verification" onClick={closeMenu}>Background Verification</Link></li>
              <li><Link to="/international-job" onClick={closeMenu}>International Job</Link></li>
            </ul>
          </li>

          <li className={`navbar-item dropdown ${openDropdown === 'broadcast' ? 'open' : ''}`}>
            <Link
              to="#broadcast"
              className="navbar-link"
              onClick={() => handleDropdownClick('broadcast')}
            >
              Broadcast <span className="dropdown-arrow">▼</span>
            </Link>
            <ul className="dropdown-menu">
              <li><Link to="/social-media-profiling" onClick={closeMenu}>Social Media Profiling</Link></li>
              <li><Link to="/live-interview-schedule" onClick={closeMenu}>Live Interview Schedule</Link></li>
              <li><Link to="/profile-distribution" onClick={closeMenu}>Profile Distributer</Link></li>
              <li><Link to="/portfolio" onClick={closeMenu}>Portfolio</Link></li>
              <li><Link to="/appointment" onClick={closeMenu}>HR Appointment</Link></li>
              <li><Link to="/consultant" onClick={closeMenu}>Preparation By Consultant</Link></li>
            </ul>
          </li>

          <li className={`navbar-item dropdown ${openDropdown === 'career-advisor' ? 'open' : ''}`}>
            <Link
              to="#career-advisor"
              className="navbar-link"
              onClick={() => handleDropdownClick('career-advisor')}
            >
              Career Advisor <span className="dropdown-arrow">▼</span>
            </Link>
            <ul className="dropdown-menu">
              <li><Link to="/dream-job" onClick={closeMenu}>Dream Job Finder</Link></li>
              <li><Link to="/consultant-appointment" onClick={closeMenu}>Consultant Appointment</Link></li>
              <li><Link to="/profile-replacement" onClick={closeMenu}>Profile Replacement</Link></li>
              <li><Link to="/ai" onClick={closeMenu}>Chat GPT & AI Management</Link></li>
              <li><Link to="/gst" onClick={closeMenu}>GST</Link></li>
              <li><Link to="/tds" onClick={closeMenu}>TDS & Service Tax</Link></li>
              <li><Link to="/reimbursement" onClick={closeMenu}>Reimbursement</Link></li>
            </ul>
          </li>

          <li className="navbar-item">
            <Link to="/contact-us" className="navbar-link" onClick={closeMenu}>Contact Us</Link>
          </li>

          {/* Register button remains unchanged */}
          <li className="navbar-item register-item">
            <RegButton />
          </li>
        </ul>


        {/* Mobile Menu Toggle */}
        <div className={`navbar-toggle ${isMenuOpen ? "active" : ""}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
