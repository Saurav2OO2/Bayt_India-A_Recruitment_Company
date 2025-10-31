import React from 'react';
import { useState, useEffect } from 'react';
import './CreativeTranscript.css';
import {FaFileArchive, FaSearchPlus, FaStar, FaSuperpowers} from 'react-icons/fa';
import PaymentPage from '../../../../Payment/PaymentPage';

const CreativeTranscript = () => {

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const [showPaymentPage, setShowPaymentPage] = useState(false);

  // Show payment page when button is clicked
  if (showPaymentPage) {
    return <PaymentPage onBack={() => setShowPaymentPage(false)} />;
  }

  return (
    <div className="creative-transcript">

      {/* Hero Section */}
      <section className="hero-ct">
        <div className="hero-overlay-ct">
          <div className="container">
            <div className="hero-content_black">
              <h1>Creative<br />Transcription</h1>
              <p
                style={{ color: "white", fontWeight:'bold'}}>Differentiate yourself from the crowd and increase visibility to the recruiters</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="key-features">
        <div className="container">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <div><FaFileArchive size={35} /></div>
              </div>
              <p>Tag yourself as an active job seeker</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <div><FaStar size={35} /></div>
              </div>
              <p>Highlight your profile</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <div><FaSearchPlus size={35} /></div>
              </div>
              <p>Gain competitive edge</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <div><FaSuperpowers size={35} /></div>
              </div>
              <p>Get immediate attention</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rank on Top Section */}
      <section className="rank-section">
        <div className="container">
          <div className="rank-content">
            <div className="rank-text">
              <h2>Rank on Top in Search Result</h2>
              <p>Search all the open positions on the web. Get your own personalized salary estimate. Read reviews on over 8 lac companies worldwide.</p>

              <div className="features-list">
                <h3>Features:</h3>
                <div className="feature-point">
                  <span className="number">1</span>
                  <span>Standard Interview Preparation</span>
                </div>
                <div className="feature-point">
                  <span className="number">2</span>
                  <span>Extra Mock Interview Session</span>
                </div>
                <div className="feature-point">
                  <span className="number">3</span>
                  <span>Salary Negotiation Support</span>
                </div>
              </div>
            </div>
            <div className="rank-image">
              <img src="https://careerbuilderind.com/wp-content/uploads/2023/06/teleinterview.jpg" alt="Professional working" />
            </div>
          </div>
        </div>
      </section>

      {/* Profile Issues Section */}
      <section className="profile-issues">
        <div className="container">
          <h2>Why Your profile might goes unnoticed in recruiter search?</h2>
          <div className="issues-content">
            <div className="issues-image">
              <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-featured-profile-helps-you-img-2.png" alt="Profile illustration" />
            </div>
            <div className="issues-list">
              <div className="issue-item">
                <div className="issue-number">1</div>
                <p>Studies show that recruiters skim profiles for an average of 7 seconds</p>
              </div>
              <div className="issue-item">
                <div className="issue-number">2</div>
                <p>Your profile gets cluttered amongst millions of other job seekers</p>
              </div>
              <div className="issue-item">
                <div className="issue-number">3</div>
                <p>Your profile lacks the unique factor to stand out among your peers</p>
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

      {/* What You Get Section */}
      <section className="what-you-get">
        <div className="container">
          <h2>What You Will Get?</h2>
          <div className="benefits-content">
            <div className="benefits-list">
              <div className="benefit-item">
                <span className="bullet">•</span>
                <p><strong>Highlighter</strong> gives your profile a competitive edge</p>
              </div>
              <div className="benefit-item">
                <span className="bullet">•</span>
                <p><strong>Get immediate attention</strong> and view by employers</p>
              </div>
              <div className="benefit-item">
                <span className="bullet">•</span>
                <p><strong>Turns the spotlight</strong> on you in our recruiter search result.</p>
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
          <h2>Creative Transcription Service Activation</h2>
          <div className="activation-content">
            <div className="consultant-info">
              <div className="consultant-image-ct">
                <img src="https://careerbuilderind.com/wp-content/uploads/2023/07/vb.png" alt="Consultant" />
              </div>
            </div>
            <div className="service-details">
              <div className="service-steps">
                <div className="step">
                  <span className="step-number">1</span>
                  <p><strong>Profile Design and Developed</strong><br />by expert content writer.</p>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <p><strong>Relationship Manager (10+ year Exp.)</strong> will get appointed on profile.</p>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <p><strong>Interviews</strong> will get scheduled priority.</p>
                </div>
                <div className="step">
                  <span className="step-number">4</span>
                  <p><strong>Interview and Profile update</strong> will get shared on mail and via SMS</p>
                </div>
                <div className="step">
                  <span className="step-number">5</span>
                  <p><strong>100% Selection guarantee.</strong></p>
                </div>
              </div>
              <div className="pricing-buttons">
                <button className="price-btn primary">Buy Service ₹4999</button>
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

export default CreativeTranscript;