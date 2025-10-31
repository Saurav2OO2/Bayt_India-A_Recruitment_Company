import React from "react";
import "./PriorityApplicant.css";
import { useState, useEffect } from "react";
import { FaAddressBook, FaAdn, FaAffiliatetheme, FaAlgolia, FaAmericanSignLanguageInterpreting, FaArchway, FaEye, FaProjectDiagram, FaWeixin } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const PriorityApplicant = () => {

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const [showPaymentPage, setShowPaymentPage] = useState(false);

  if (showPaymentPage) {
    return <PaymentPage onBack={() => setShowPaymentPage(false)} />;
  }

  return (
    <div className="priority-container">
      {/* Hero Section */}
      <section className="hero-ea">
        <div className="hero-overlay-pa">
          <h1>Executive Applicant</h1>
          <p style={{ color: "white" }}>Rank your profile at the top to make you stand out in a crowd of jobseekers</p>
        </div>
      </section>

      {/* Key Features */}
      <section className="features">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div><FaProjectDiagram size={45} /></div>
            Rank higher in search results</div>
          <div className="feature-card">
            <div><FaEye size={45} /></div>
            Get up to 10X attention from recruiters</div>
          <div className="feature-card">
            <div><FaWeixin size={45} /></div>
            Showcase yourself as an active jobseeker</div>
          <div className="feature-card">
            <div><FaAmericanSignLanguageInterpreting size={45} /></div>
            Increase chance of getting shortlisted</div>
        </div>
      </section>

      {/* Highlight Profile */}
      <section className="highlight">
        <div className="highlight-text">
          <h2>Highlight Your Profile</h2>
          <p>Your profile is marked as “Featured” to make you stand out in the Career Enhancer Database as an active jobseeker.</p>
          <ul>
            <li>Highlight your Application</li>
            <li>Become an Early Applicant</li>
            <li>Get job recommendations via SMS</li>
          </ul>
        </div>
        <div className="highlight-img">
          <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/slider1.png" alt="Profile Highlight" />
        </div>
      </section>

      {/* Why Profile Unnoticed */}
      <section className="profile-issues">
        <div className="container">
          <h2>Why Your profile might goes unnoticed in recruiter search?</h2>
          <div className="issues-content">
            <div className="issues-image">
              <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/career-booster-benefitType1-1.png" alt="Profile illustration" />
            </div>
            <div className="issues-list">
              <div className="issue-item">
                <div className="issue-number">1</div>
                <p>Use of Keywords in a way that Application Tracker ranks you</p>
              </div>
              <div className="issue-item">
                <div className="issue-number">2</div>
                <p>Get professionally written resume which helps you get your dream job</p>
              </div>
              <div className="issue-item">
                <div className="issue-number">3</div>
                <p>You are showcased as an active job seeker who is keenly looking</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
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
      <br />
      <br />
      <h2>Executive Applicants Benefits ?</h2>
      <div className="ep-section ep-benefits">
        <ul>
          <li>Your profile is upfront when recruiters search candidate like you</li>
          <li>You are showcased as an active job seeker who is keenly looking</li>
          <li>Increase your chances of getting shortlisted in an interview</li>
        </ul>
        {/* </div> */}
        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/resume-highlighter-benefitType1-1.png" alt="" width={300} />
      </div>

      <div className="ep-section ep-how-it-works">
        <h2>How Executive Applicant Works?</h2>
        <div className="ep-how-list">
          <div>
            <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-featured-profile-helps-you-img-1.png" />
            <p>Your profile doesn’t get attention as it is not on the top of the page</p>
          </div>
          <div>
            <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-featured-profile-helps-you-img-2-1.png" />
            <p>Buy Featured Profile to help get your profile more visibility</p>
          </div>
          <div>
            <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-featured-profile-helps-you-img-3.png" />
            <p>Your profile gets featured to get rank top in recruiter search result</p>
          </div>
        </div>
      </div>

      <div className="ep-section ep-best-service">
        <h2>How To Get The Best Of This Service?</h2>
        <ul>
          <li>
            <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-get-benifit1.png" alt="" />
            <span>Frequently login into your account. Login at least once every week</span>
          </li>
          <li>
            <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-get-benifit1.png" alt="" />
            <span>Update your skills with keywords to match with recruiter needs</span>
          </li>
          <li>
            <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-get-benifit1.png" alt="" />
            <span>Make sure profile completion is 100%</span>
          </li>
        </ul>
      </div>

      {/* What You Get Section */}
      <section className="what-you-get">
        <div className="container">
          <h2>What You Will Get?</h2>
          <div className="benefits-content">
            <div className="benefits-list">
              <div className="benefit-item">
                <span className="bullet">•</span>
                <p>Place your request as per your experience level and we’ll match you with a professional writer who’s experienced in your industry</p>
              </div>
              <div className="benefit-item">
                <span className="bullet">•</span>
                <p>Good first impression, recruiters search your linkedin profile first before even opening your CV</p>
              </div>
              <div className="benefit-item">
                <span className="bullet">•</span>
                <p>Stronger linkedin profile leads to strong professional network</p>
              </div>
            </div>
            <div className="benefits-image">
              <img src="https://careerbuilderind.com/wp-content/uploads/2021/02/store-keeper-1536x1026.jpg" alt="Professional woman working" />
            </div>
          </div>
        </div>
      </section>

      {/* Service Activation Section */}
      <section className="service-activation">
        <div className="container">
          <h2>Executive Applicant Service Activation</h2>
          <div className="activation-content">
            <div className="consultant-info">
              <div className="consultant-image">
                <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/g1.jpg" alt="Consultant" />
              </div>
            </div>
            <div className="service-details">
              <div className="service-steps">
                <div className="step">
                  <span className="step-number">1</span>
                  <p>Profile Maintained by expert professional (Visual and Text Format).</p>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <p>Professional Advisor (20+ year Exp.) will get appointed on profile.</p>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <p><strong>Interviews</strong> will get scheduled priority.</p>
                </div>
                <div className="step">
                  <span className="step-number">4</span>
                  <p><strong>Profile update</strong> will get shared on mail</p>
                </div>
              </div>

              <div className="pricing-buttons">
                <button className="price-btn primary">Buy Service ₹8,499</button>
                <button className="price-btn tertiary"
                  onClick={() => setShowPaymentPage(true)}
                >Click Here to start Service</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* donwload */}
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

export default PriorityApplicant;
