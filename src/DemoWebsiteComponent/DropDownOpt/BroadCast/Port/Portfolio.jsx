import React, { useEffect, useState } from "react";
import "./Portfolio.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const Portfolio = () => {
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
            <section className="sm-hero">
                <div className="sm-hero-content">
                    <h1>Portfolio Management</h1>
                </div>
            </section>

            {/* Features */}
            <section className="sm-features">
                <h2>Key Benefits</h2>
                <div className="sm-feature-grid">
                    <div className="sm-feature-card">
                        <FaShieldAlt size={40} />
                        <h4>Step 1</h4>
                        <p>Sign Up with us</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUniversity size={40} />
                        <h4>Step 2</h4>
                        <p>Profile Review</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaClipboardCheck size={40} />
                        <h4>Step 3</h4>
                        <p>Manage Portfolio</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUserGraduate size={40} />
                        <h4>Step 4</h4>
                        <p>Get Placed</p>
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

            {/* Verification Sections */}
            <section className="sm-section">
                <div className="sm-section-text">
                    <h2>Why Portfolio Management?
                    </h2>
                    <p>
                        The simplest and easiest explanation I can give you is this: a portfolio is a visual and emotional representation of your career journey and notable achievements. It’s an engaging way to tell your story and show potential employers what you are capable of.
                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/Image-consulting-1024x555.jpg" alt="Social Media Check" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>What is the goal of your portfolio?
                    </h2>
                    <p>
                        Your portfolio should tell a coherent story about who you are and demonstrate who you could be for the hiring company. The main goal of your portfolio is to show hiring managers you are the ideal candidate for the role you are applying for by:
                    </p>
                    <ul>
                        <li>
                            Highlighting the most relevant achievements
                        </li>
                        <li>
                            Demonstrating your thought process
                        </li>
                        <li>
                            Helping hiring managers imagine what it would be like to work with you
                        </li>
                    </ul>
                    <p>
                        You can use a portfolio to help you land a new job or when you are applying for a promotion internally. The goal will be the same – to demonstrate who you are and what you can do.
                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2025/02/Biodata-Personal-Website-Template-scaled-1-1200x1200.jpg" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Manage your Portfolio By Career Builder</h2>
                    <ul>
                        <li>
                            You can have an “always-on” approach by creating a personal website to serve as your portfolio. This way if anyone searches for your name online they could land on your portfolio.
                        </li>
                        <li>
                            You can link to your portfolio from your resume and LinkedIn profile.
                        </li>
                        <li>
                            You can send it to the recruiter or hiring manager before an interview to set the context of the conversation.
                        </li>
                        <li>
                            You can send it as part of your thank you or follow-up email following an interview to improve your chances or seal the deal.
                        </li>
                        <li>
                            You can leave hard copies as leave-behinds for interviewers to review, with instructions to review more via your website or online portfolio. These leave-behinds can be especially helpful for research, a trifold brochure, or a longer-form piece where an interviewer may prefer to read a printed copy.
                        </li>
                    </ul>
                </div>
            </section>

            {/* Service Activation */}
            <section className="sm-activation">
                <h2>Activate Portfolio Management Now!</h2>
                <div className="sm-activation-grid">
                    <div className="sm-activation-image">
                        <img src="https://careerbuilderind.com/wp-content/uploads/2025/02/thumbnail-1024x576-1.png" alt="Activation" />
                    </div>
                    <div className="sm-activation-info">
                        <p>Your portfolio should include anything that serves your goal of demonstrating who you are and what you are capable of, but it also needs to be short, digestible, and engaging. That means you shouldn’t include your entire work history or everything that happened to you since you were six.

                        There are tons of advice online about what to include, I’ll share what my portfolio contains below, but here are a few ideas to get you started:
                        </p>
                        <ol>
                            <li>Introduction (about me)</li>
                            <li>Mission/vision (your “why”)</li>
                            <li>Work examples/deliverables (an article you wrote, video you created)</li>
                            <li>Case studies highlighting your achievements (problem, process, solution, results – your classic STAR)</li>
                            <li>Processes you’ve created/improves</li>
                            <li>Strategic decisions (negotiating with a vendor to reduce costs, team structure, budget allocation)</li>
                            <li>Keynotes, interviews, thought leadership content</li>
                            <li>Awards and recognition
                            </li>
                            <li>Professional recommendations</li>
                        </ol>
                        <div className="sm-activation-buttons">
                            <button className="sm-btn-primary">Buy Now! ₹89,999</button>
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

export default Portfolio;