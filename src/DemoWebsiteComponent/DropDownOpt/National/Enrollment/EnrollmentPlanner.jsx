import React from "react";
import "./EnrollmentPlanner.css";
import { useState, useEffect } from "react";
import { FaAirFreshener, FaCalendar, FaCode, FaCreativeCommonsPdAlt, FaCreativeCommonsSampling, FaEdge, FaEye, FaFile, FaInvision, FaLowVision, FaPlay, FaProcedures, FaProjectDiagram, FaRProject } from "react-icons/fa";
import PaymentPage from '../../../../Payment/PaymentPage';

const EnrollmentPlanner = () => {

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const [showPaymentPage, setShowPaymentPage] = useState(false);

  if (showPaymentPage) {
    return <PaymentPage onBack={() => setShowPaymentPage(false)} />;
  }

  return (
    <div className="enrolment-container">
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content_black">
          <h1>Enrolment Planner</h1>
          <p
            style={{ color: "white" }}>
            Search all the open positions on the web. Get your own personalized
            salary estimate.
          </p>
        </div>
      </header>

      {/* Key Features */}
      <section className="key-features">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-item">
            <div className="faIcon"><FaProjectDiagram size={35} /></div>
            Professional help for your desire job Search
          </div>
          <div className="feature-item">
            <div className="faIcon"><FaEye size={35} /></div>
            Increase visibility to your profile</div>
          <div className="feature-item">
            <div className="faIcon"><FaPlay size={35} /></div>
            Gain competitive edge</div>
          <div className="feature-item">
            <div className="faIcon"><FaCalendar size={35} /></div>
            Get recruiters attention</div>
        </div>
      </section>

      {/* Rank on Top Section */}
      <section className="rank-section">
        <div className="rank-text">
          <h2>Rank on Top in Search Result</h2>
          <p>
            No more monotonous approach for searching for a job. Do not worry
            about the resume and cover letter provides you a professional resume
            highlighting your skills. This combo also includes sending your
            resume to various companies. Each recruiter is a unique Career
            Headhunt service to tap on your desired job.
          </p>
          <ul>
            <li>Standard Interview Preparation</li>
            <li>Extra Mock Interview Session</li>
            <li>Salary Negotiation Support</li>
          </ul>
        </div>
        <div className="rank-img">
          <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/slider1.png" alt="Professional" />
        </div>
      </section>

      {/* Recruiter Search Tips */}
      <section className="recruiter-tips">
        <h2>Why Your profile might goes unnoticed in recruiter search?</h2>
        <ul>
          <li>Highlight your education background and key skills</li>
          <li>
            Use relevant Keywords in a way that recruiters looks for in your
            profile
          </li>
          <li>Helps you to create a strong professional network</li>
        </ul>
      </section>

      <div className="banner" id="data-banner">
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

      {/* What You Will Get */}
      <section className="benefits">
        <h2>What You Will Get?</h2>
        <ul>
          <li>
            Place your request as per your experience level and we’ll match you
            with a professional writer who’s experienced in your industry
          </li>
          <li>
            Good first impression, recruiters search your LinkedIn profile first
            before even opening your CV
          </li>
          <li>
            Stronger LinkedIn profile leads to strong professional network
          </li>
        </ul>
        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-featured-profile-helps-you-img-2.png" alt="Benefits" />
      </section>

      {/* Service Activation */}
      <section className="activation-ep">
        <h2>Enrolment Planner Service Activation</h2>
        <div className="activation-content-ep">
          <div className="activation-img-ep">
            <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/h51.jpg" alt="Service" />
          </div>
          <div className="row-banaunga">
            <div className="my-li-ep">
              <ul>
                <li>Profile maintained by the expert content writer</li>
                <li>
                  Professional Advisor (20+ year Exp.) will get appointed on profile.
                </li>
                <li>Interviews will get scheduled on priority.</li>
                <li>Profile update will get shared on mail and SMS</li>
                <li>100% selection assistance</li>
              </ul>
            </div>
            <div className="activation-buttons-ep">
              <button className="buy-btn-ep">Buy Service ₹5467</button>
              <button className="start-btn-ep"
                onClick={() => setShowPaymentPage(true)}
              >Click Here to start Service</button>
            </div>
          </div>
        </div>
      </section>

      {/* App Download */}
      <div className="download-container" id="chut">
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

export default EnrollmentPlanner;
