import react from 'react';
import { useEffect, useState, useRef } from 'react';
import './Footer.css';
import { FaArrowAltCircleUp, FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {

    const [showBackToTop, setShowBackToTop] = useState(false);

    // Scroll event handler
    const handleScroll = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        // calculate scroll percentage
        const scrollPercent = (scrollTop + windowHeight) / docHeight;

        // show button when 75% down the page
        setShowBackToTop(scrollPercent >= 0.90);
    };

    // Scroll to top function
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-content">
                    {/* Logo and Description Section */}
                    <div className="footer-section footer-brand">
                        <div className="logo">
                            <h2>The Bayt Ind</h2>
                        </div>
                        <p className="brand-description">
                            The Bayt Ind is dedicated to bringing you in-depth advice across
                            industries and covers all aspects of our quickly evolving workplace.
                            Everything the modern professional needs to know is available at a click
                            and new articles appear daily. Check out the latest news – or choose from
                            a career category that interests you.
                        </p>
                    </div>

                    {/* Map Section */}
                    <div className="footer-section footer-map">
                        <div className="map-container">
                            <div className="map-header">
                                <div className="location-pin"></div>
                                <div className="location-info">
                                    <h3>Gurugram</h3>
                                    <p>Haryana, India</p>
                                </div>
                            </div>
                            <div className="map-embed">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.8580573965164!2d77.6033525!3d12.980929099999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16636d0df21d%3A0x89db3be1cd25c8a!2sPrestige%20Central%2C%2036%2C%20Infantry%20Rd%2C%20Tasker%20Town%2C%20Shivaji%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560001!5e0!3m2!1sen!2sin!4v1761573553250!5m2!1sen!2sin"
                                    width="100%"
                                    height="200"
                                    style={{ border: 0, borderRadius: '8px' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Gurugram Location Map"
                                ></iframe>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links Section */}
                    <div className="footer-section footer-links">
                        <h3>Quick Links</h3>
                        <ul className="footer-nav">
                            <li><Link to="/contact-us" href="#contact">Contact us</Link></li>
                            <li><a href="/">Our Top Recruiter</a></li>
                            <li><a href="/">Career Tips</a></li>
                            <li><a href="/privacy">Privacy Policy</a></li>
                            <li><a href="/terms">Terms of use</a></li>
                            <li><a href="/refund">Refund Policy</a></li>
                            <li><Link to="/" href="#jobs">Browse Jobs</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Copyright Section */}
                <div className="footer-bottom">
                    <div className="copyright">
                        <p>&copy; 2024 The Bayt Ind. All rights reserved.</p>
                    </div>
                    <div className="social-links">
                        <a href="https://www.facebook.com/Baytcom/" aria-label="Facebook">
                            <div><FaFacebook /></div>
                        </a>
                        <a href="https://x.com/baytjobs" aria-label="Twitter">
                            <div><FaTwitter /></div>
                        </a>
                        <a href="https://www.linkedin.com/company/bayt.com/" aria-label="LinkedIn">
                            <div><FaLinkedin /></div>
                        </a>
                        <a href="https://www.instagram.com/baytcom/?hl=en" aria-label="Instagram">
                            <div><FaInstagram /></div>
                        </a>
                    </div>
                </div>
            </div>

            {/* Back to Top Button */}
            <button
                className={`back-to-top ${showBackToTop ? "show" : ""}`}
                onClick={scrollToTop}
                aria-label="Back to top"
            >
                <div><FaArrowAltCircleUp/></div>
            </button>
        </footer>
    );
};

export default Footer;