import React from "react";
import { useState, useEffect } from "react";
import "./CareerEnhancement.css";
import { FaChartArea, FaChartBar, FaNetworkWired, FaRegCaretSquareRight, FaRegHandPointRight, FaSearch, FaSearchDollar } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const CareerEnhancement = () => {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [showPaymentPage, setShowPaymentPage] = useState(false);

    // Show payment page when button is clicked
    if (showPaymentPage) {
        return <PaymentPage onBack={() => setShowPaymentPage(false)} />;
    }

    return (
        <div className="career-enhancement">
            {/* Hero Section */}
            <section className="hero_1">
                <div className="hero-content" style={{ color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.6)', padding: '20px', borderRadius: '10px' }}>
                    <h1>Career <span>Enhancement</span></h1>
                    <p style={{ color: 'white' }}>
                        Differentiate yourself from the crowd and increase visibility to the recruiters
                    </p>
                </div>
            </section>

            {/* Key Features */}
            <section className="key-features">
                <h2>Key Features</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div><FaChartBar size={40} /></div>
                        <p>Rank higher in search results</p>
                    </div>
                    <div className="feature-card">
                        <div><FaNetworkWired size={40} /></div>
                        <p>Be accessible to More recruiters</p>
                    </div>
                    <div className="feature-card">
                        <div><FaRegHandPointRight size={40} /></div>
                        <p>Right keywords for better selection</p>
                    </div>
                    <div className="feature-card">
                        <div><FaSearch size={40} /></div>
                        <p>Get recruiter attention</p>
                    </div>
                </div>
            </section>

            {/* Recruiter Result */}
            <section className="recruiter-result">
                <div className="result-text">
                    <h2>Rank on Top in Recruiter Result</h2>
                    <p>
                        Search all the open positions on the web. Get your own personalized
                        salary estimate, Read reviews on over 8 lac companies worldwide.
                    </p>
                    <ul>
                        <li>Standard Interview Preparation</li>
                        <li>Extra Mock Interview Session</li>
                        <li>Salary Negotiation Support</li>
                    </ul>
                </div>
                <div className="result-image">
                    <img
                        src="https://img.freepik.com/free-photo/hr-manager-interviewing-candidate-office_23-2149338744.jpg"
                        alt="Recruiter Discussion"
                    />
                </div>
            </section>

            {/* Why Choose */}
            <section className="why-choose">
                <h2>Why to go with Career Enhancement Service?</h2>
                <div className="why-grid">
                    <div className="why-card">
                        <p>Use of Keywords in a way that Application Tracker ranks you</p>
                    </div>
                    <div className="why-card">
                        <p>
                            Get professionally written resume which helps you get your dream job
                        </p>
                    </div>
                    <div className="why-card">
                        <p>
                            You are showcased as an active job seeker who is keenly looking
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <div className="banner">
                <div className="banner-item">
                    <span className="stat">15,000+</span>
                    <span className="label">Job Posted</span>
                </div>
                <div className="banner-item">
                    <span className="stat">12,000+</span>
                    <span className="label">Job Application</span>
                </div>
                <div className="banner-item">
                    <span className="stat">130</span>
                    <span className="label">Job Filed</span>
                </div>
                <div className="banner-item">
                    <span className="stat">2,500+</span>
                    <span className="label">Companies Associated</span>
                </div>
            </div>

            {/* What You Get */}
            <section className="what-you-get-ce">
                <h2>What You Will Get?</h2>
                <ul>
                    <li>Increase your chances of getting shortlisted in an interview</li>
                    <li>Use of Keywords in a way that Application Tracker ranks you</li>
                    <li>Highlight your education background and key skills</li>
                </ul>
                <img
                    src="https://img.freepik.com/free-vector/job-interview-concept-illustration_114360-1501.jpg"
                    alt="What You Get"
                />
            </section>

            {/* Service Activation */}
            <section className="service-activation">
                <h2>Career Enhancement Service Activation</h2>
                <div className="activation-container">
                    <div className="activation-image">
                        <img
                            src="https://img.freepik.com/free-photo/woman-working-laptop-home-office_1303-17338.jpg"
                            alt="Service Activation"
                        />
                    </div>
                    <div className="activation-info">
                        <ol>
                            <li>
                                Profile Design by expert content writer (Visual and Text Format).
                            </li>
                            <li>
                                Relationship Manager (20+ year Exp.) will get appointed on profile.
                            </li>
                            <li>Interviews will get scheduled on priority.</li>
                            <li>
                                All update related to profile will get shared on mail.
                            </li>
                        </ol>
                        <div className="activation-buttons">
                            <button className="btn-primary">Buy Service ₹6999</button>
                            <button className="btn-tertiary"
                            onClick={() => setShowPaymentPage(true)}>Click Here to start Service</button>
                        </div>
                    </div>
                </div>
            </section>

            <div className="download-container" id='chut'>
                <div className="download-content">
                    <h2 id="download-text">Download Our App Now!</h2>
                    <p>Download our app to keep posted about openings</p>
                    <div className="btn-group">
                        <a href="#" className="download-btn">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Android" />
                        </a>
                        <a href="#" className="download-btn">
                            <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="iOS" />
                        </a>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default CareerEnhancement;
