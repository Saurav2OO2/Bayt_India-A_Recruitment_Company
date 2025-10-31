import React, { useEffect, useState } from "react";
import "./ProfileDistribute.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaRegFileAlt, FaSortNumericDownAlt, FaRegFontAwesomeLogoFull, FaBook, FaPersonBooth, FaSearch, FaList } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const ProfileDistribute = () => {
    const [showPaymentPage, setShowPaymentPage] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (showPaymentPage) {
        return <PaymentPage onBack={() => setShowPaymentPage(false)} />;
    }

    return (
        <div className="education-verification">
            {/* Hero Section */}
            <section className="hero-edu-pd">
                <div className="hero-content" style={{ color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.6)', padding: '20px', borderRadius: '10px' }}>
                    <h1>
                        Profile Distribution Services For International Location
                    </h1>
                    <p style={{ color: 'white' }}>Get One Step Closer to a Job Interview</p>
                </div>
            </section>

            {/* Key Features */}
            <section className="edu-features">
                <h2>Key Benefits</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <FaShieldAlt size={40} />
                        <h4>Service Activation</h4>
                        <p>Activate the service as suggested by our team</p>
                    </div>
                    <div className="feature-card">
                        <FaUniversity size={40} />
                        <h4>Customize</h4>
                        <p>Customize checks to your specific needs</p>
                    </div>
                    <div className="feature-card">
                        <FaClipboardCheck size={40} />
                        <h4>Liaise</h4>
                        <p>Liaise with a dedicated account manager</p>
                    </div>
                    <div className="feature-card">
                        <FaUserGraduate size={40} />
                        <h4>Request & Checks</h4>
                        <p>Submission of documents for verification</p>
                    </div>
                    <div className="feature-card">
                        <FaSortNumericDownAlt size={40} />
                        <h4>Download Report</h4>
                        <p>View & download reports from your CRM Dashboard</p>
                    </div>
                </div>
            </section>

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

            {/* Verification Process */}
            <section className="verification-process">
                <div className="process-text">
                    <h2>Profile Distribution Services in India to Advance Your Job Search for international</h2>
                    <h4>
                        We are the top CV distribution service provider in India and helps job seekers connect fast with recruiters in India. Our team understands your career goals and helps you connect with recruitment and job placement agencies in India with minimal effort.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/230106142621-linkedin-stock-1024x683.jpg"
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>How it Works?</h2>
                    <h4>We distribute your professional CV in a format that can be easily noticed by recruiters and their systems. Our sophisticated CV distribution service in India includes the following benefits:</h4>
                    <ul>
                        <li>
                            Choose recruiters in your desired city or country from the 24 countries in the Job Nexus global footprint.
                        </li>
                        <li>
                            Select recruiters in your specific industry or sector.
                        </li>
                        <li>
                            Distribution of your CV to recruiting agencies, placement firms and talent acquisition consultancies.
                        </li>
                        <li>
                            Received a detailed recruiter outreach report of the specific recruiters who received your profile.
                        </li>
                        <li>
                            Tracked, live-updated results to know how recruiters have engaged with your profile.
                        </li>
                    </ul>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/slider1.png"
                    />
                </div>
            </section>

            {/* Why Verification Matters */}
            <section className="why-verification">
                <h2>What Is Included In Profile Distribution?</h2>
                <h4><u>Key Takeaways</u></h4>
                <br />
                <p>
                    Let us bridge the gap between you and recruitment agencies in India
                </p>
                <div className="why-grid">
                    <div className="why-card">
                        <p>Job Search Time Savings</p>
                    </div>
                    <div className="why-card">
                        <p>Reach Up to 400+ Recruiters at Once</p>
                    </div>
                    <div className="why-card">
                        <p>One-Time Fee, No Subscription or Commitment</p>
                    </div>
                </div>
            </section>

            <section className="why-verification">
                <h2>How it Works?</h2>
                <div className="why-grid">
                    <div className="why-card">
                        <FaBook size={55} />
                        <p>Submit your CV and your career goals for CV Distribution. Select country and city where you want to work.</p>
                    </div>
                    <div className="why-card">
                        <FaPersonBooth size={55} />
                        <p>We match your job search to active recruiters in your Industry in desired location or the seniority of job you desire.</p>
                    </div>
                    <div className="why-card">
                        <FaList size={55} />
                        <p>Your CV is distributed to recruiters automatically by job Nexus to their applicant tracking systems.</p>
                    </div>
                    <div className="why-card">
                        <FaSearch size={55} />
                        <p>Receive a detailed report on the CV distribution that also tracks recruiter interaction with your Information, live.</p>
                    </div>
                </div>
            </section>

            {/* Service Activation */}
            <section className="service-activation">
                <h2>Profile Distribution Services</h2>
                <div className="activation-container">
                    <div className="activation-image">
                        <img
                            src="https://careerbuilderind.com/wp-content/uploads/2023/05/133-1337263_job-seeker-icon-hd-png-download.png"
                            alt="Service Activation"
                        />
                    </div>
                    <div className="activation-info">

                        <p>Let us bridge the gap between you and the recruitment agencies in India.</p>

                        <ol>
                            <li>Reach Up to 400 + Recruiters at Once</li>
                            <li>Job Search Time Savings</li>
                            <li>One-Time Fee, No Subscription or Commitment</li>
                        </ol>

                        <div className="activation-buttons">
                            <button className="btn-primary">Activate My Service Now! ₹28,989</button>
                            <button className="btn-tertiary" onClick={() => setShowPaymentPage(true)}>
                                Click Here to Start Service
                            </button>
                        </div>
                    </div>
                </div>
                <br />
                <br />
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

export default ProfileDistribute;