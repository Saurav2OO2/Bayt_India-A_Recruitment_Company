import React from 'react';
import { useState, useEffect } from 'react';
import "./ReferralTransfer.css";
import { FaArchive, FaEye, FaFileArchive, FaFlag, FaGreaterThanEqual, FaPersonBooth, FaSearchengin, FaSearchPlus, FaSeedling, FaStar, FaSuperpowers, FaWonSign } from 'react-icons/fa';
import PaymentPage from '../../../../Payment/PaymentPage';

const ReferralTransfer = () => {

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
            <section className="hero-rt">
                <div className="hero-overlay-rt">
                    <div className="container">
                        <div className="hero-content_black">
                            <h1>Referral<br />Transfer</h1>
                            <p
                                style={{ color: "white" }}>No more monotonous approach for searching for a job</p>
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
                                <div><FaPersonBooth size={35} /></div>
                            </div>
                            <p>Tag yourself as an active job seeker</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">
                                <div><FaEye size={35} /></div>
                            </div>
                            <p>Highlight your profile</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">
                                <div><FaFlag size={35} /></div>
                            </div>
                            <p>Gain competitive edge</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">
                                <div><FaSearchengin size={35} /></div>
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
                            <h2>Rank Higher In Search Results</h2>

                            <div className="features-list">
                                <h3>Features:</h3>
                                <div className="feature-point">
                                    <span className="number">1</span>
                                    <span>Highlight your education background and key skills</span>
                                </div>
                                <div className="feature-point">
                                    <span className="number">2</span>
                                    <span>Use relevant Keywords in a way that recruiters looks for in your profile</span>
                                </div>
                                <div className="feature-point">
                                    <span className="number">3</span>
                                    <span>Helps you to create a strong professional network</span>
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
            <h2>Referral Transfer Benefits ?</h2>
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
                <h2>How It Works?</h2>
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
                    <h2>How Referral Transfer Works?</h2>
                    <div className="activation-content">
                        <div className="consultant-info">
                            <div className="consultant-image">
                                <img src="https://careerbuilderind.com/wp-content/uploads/2023/07/vb.png" alt="Consultant" />
                            </div>
                        </div>
                        <div className="service-details">
                            <div className="service-steps">
                                <div className="step">
                                    <span className="step-number">1</span>
                                    <p><strong>Linkedin profile build</strong><br />by expert content professional.</p>
                                </div>
                                <div className="step">
                                    <span className="step-number">2</span>
                                    <p><strong>Relationship Manger (15+ year Exp.)</strong> will get appointed on profile.</p>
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
                                <button className="price-btn primary">Buy Service ₹5999</button>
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

export default ReferralTransfer;