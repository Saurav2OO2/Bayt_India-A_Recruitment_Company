import React, { useEffect, useState } from "react";
import "./ProfileReplacement.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const ProfileReplacement = () => {
    const [showPaymentPage, setShowPaymentPage] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (showPaymentPage) {
        return <PaymentPage onBack={() => setShowPaymentPage(false)} />;
    }

    return (
        <div className="socialmedia-container">

            {/* Hero */}
            <section className="pr-hero">
                <div className="sm-hero-content">
                    <h1>Profile Replacement</h1>
                    <p>Get your dream job faster with us</p>
                </div>
            </section>

            {/* Features */}
            <section className="sm-features">
                <h2>Replace your Profile by other Eligible Candidate</h2>
                <div className="sm-feature-grid">
                    <div className="sm-feature-card">
                        <FaShieldAlt size={40} />
                        <h4>Step 1</h4>
                        <p>Sign Up with us</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUniversity size={40} />
                        <h4>Step 2</h4>
                        <p>Professional Advisior Appointment </p>
                    </div>
                    <div className="sm-feature-card">
                        <FaClipboardCheck size={40} />
                        <h4>Step 3</h4>
                        <p>Schedule the Interview</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUserGraduate size={40} />
                        <h4>Step 4</h4>
                        <p>Get the Dream Job</p>
                    </div>
                </div>
            </section>

            {/* Stats Banner */}
            <section className="sm-stats">
                <div className="sm-stat-card">
                    <span className="sm-stat-number">15,000+</span>
                    <span className="sm-stat-label">Job Posted</span>
                </div>
                <div className="sm-stat-card">
                    <span className="sm-stat-number">12,000+</span>
                    <span className="sm-stat-label">Job Applications</span>
                </div>
                <div className="sm-stat-card">
                    <span className="sm-stat-number">130</span>
                    <span className="sm-stat-label">Job Filed</span>
                </div>
                <div className="sm-stat-card">
                    <span className="sm-stat-number">2,500+</span>
                    <span className="sm-stat-label">Companies</span>
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>Why Profile Replacement?</h2>
                    <h4>
                        An organization chart is a list of all the positions at a business and shows who reports to whom and who does which work. Written job descriptions let employees know what they will have to do to qualify for positions that offer advancement. An active profile ensures that the organization is getting the right candidate for its position .
                    </h4>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/Image-consulting-1024x555.jpg" alt="Social Media Check" />
                </div>
            </section>

            <section className="sm-why-choose">
                <h2>Bridging the Gap</h2>
                <h4>
                    Due to varied reasons, students who have graduated freshly out of college, as well as those who have earned a year or 2 experiences in their respective education field are unable to find a job for themselves. This has led to a huge gap between the firms and talents.

                    We plays a crucial role in linking the needy with the needful. They help in assisting individuals in finding right job which does justice to their area of study and expertise. In addition, they assist companies to find the right employee for their firm by initializing all the process usually carried out by the firms and forwarding the profiles of those who perfectly fit the bill.
                </h4>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Replace Your profile with active candidate:</h2>
                    <p>
                        Our profile replacement service lets you replace your idle,
                        non functional profile with another active and professional profile
                        at a fraction of the actual cost.
                        Thousands of working professionals are using this mind blowing
                        service to get their dream company and to get their non functional
                        profile to work. are some steps to create a stellar resume.

                        Our service allows you to build an extensive portfolio that shows your
                        educational details and work experience along with preferred salary,
                        work conditions, whether willing to relocate or not and personal qualities.

                        What about recruitment advice from a non-specialist recruiter?
                        Embarking on a talent search and growing your team can be a daunting task.
                        It can be costly, time-consuming and a little risky.
                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/strategy-consulting-440x440pxl-v2.jpg" alt="Social Media Check" />
                </div>
            </section>

            {/* Service Activation */}
            <section className="sm-activation">
                <h2>Activate Profile Replacement Now!</h2>
                <div className="sm-activation-grid">
                    <div className="sm-activation-image">
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/strategy-consulting-440x440pxl-v2.jpg" alt="Activation" />
                    </div>
                    <div className="sm-activation-info">
                        <h4>Activate Now!
                        </h4>
                        <p>
                            Replace your idle and no functional profile with an active one
                        </p>
                        <ul>
                            <li>
                                100% Safe and Secured
                            </li>
                            <li>
                                Instant profile replacement
                            </li>
                            <li>
                                Great for your upcoming career
                            </li>
                            <li>
                                Easily accepted worldwide by companies
                            </li>
                        </ul>
                        <p><u>almost 100% sure you won’t end up hating</u></p>
                        <div className="sm-activation-buttons">
                            <button className="sm-btn-primary">Replace Now! ₹72,826</button>
                            <button className="sm-btn-secondary" onClick={() => setShowPaymentPage(true)}>Click Here to Start Service</button>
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

export default ProfileReplacement;