import React, { useEffect, useState } from "react";
import "./FeaturedProfile.css";
import PaymentPage from "../../../../Payment/PaymentPage";
import { FaAcquisitionsIncorporated, FaAlignRight, FaAtlas, FaAtlassian, FaAtom, FaEye, FaHackerrank, FaHighlighter, FaImage, FaSearch, FaShower, FaTicketAlt, FaTrafficLight } from "react-icons/fa";

const FeaturedProfile = () => {

    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, []);

    const [showPaymentPage, setShowPaymentPage] = useState(false);

    // Show payment page when button is clicked
    if (showPaymentPage) {
        return <PaymentPage onBack={() => setShowPaymentPage(false)} />;
    }

    return (
        <div className="fp-container">
            {/* Header Section */}
            <header className="fp-header">
                <div className="fp-header-content">
                    <h1>Featured Profile</h1>
                    <p style={{ color: 'white' }}>Rank your profile at the top to make you stand out in a crowd of jobseekers</p>
                </div>
            </header>

            {/* Key Features */}
            <section className="fp-section fp-key-features">
                <h2>Key Features</h2>
                <div className="fp-grid">
                    <div className="fp-card">
                        <div><FaSearch size={40} /></div>
                        <p>Rank higher in recruiter’s search</p>
                    </div>
                    <div className="fp-card">
                        <div><FaEye size={40} /></div>
                        <p>Get upto 10X attention from Recruiters</p>
                    </div>
                    <div className="fp-card">
                        <div><FaHighlighter size={40} /></div>
                        <p>Showcase yourself as an active jobseeker</p>
                    </div>
                    <div className="fp-card">
                        <div><FaAtlas size={40} /></div>
                        <p>Increase chance of getting shortlisted</p>
                    </div>
                </div>
            </section>

            {/* Increase Chances */}
            <section className="fp-section fp-chances">
                <div className="fp-text">
                    <h2>Increase Chance of getting Shortlisted</h2>
                    <p>
                        It is an economic combo. These are some basic career prospects. Though there are numerous other possibilities
                        available in today’s job market, this will help you land your dream job.
                    </p>
                    <ul>
                        <li>Interview Preparation by Expert</li>
                        <li>Extra Mock Interview Session</li>
                        <li>Salary Negotiation Support</li>
                    </ul>
                </div>
                <div className="fp-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/career-booster-benefitType1-1.png"
                        alt="Increase Chance"
                    />
                </div>
            </section>

            {/* Why Unnoticed */}
            <section className="fp-section fp-unnoticed">
                <h2>Why Your profile might go unnoticed in recruiter search?</h2>
                <div className="fp-grid">
                    <div className="fp-card">
                        <p>Highlight your education background and key skills</p>
                    </div>
                    <div className="fp-card">
                        <p>Use relevant keywords in a way that recruiters look for in your profile</p>
                    </div>
                    <div className="fp-card">
                        <p>Helps you to create a strong professional network</p>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="fp-section fp-benefits">
                <h2>Featured Profile Benefits?</h2>
                <div className="fp-split">
                    <ul>
                        <li>Your profile is upfront when recruiters search candidates like you</li>
                        <li>You are showcased as an active job seeker</li>
                        <li>Increase your chances of getting shortlisted in an interview</li>
                    </ul>
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/resume-highlighter-benefitType1-1.png"
                        alt="Benefits"
                    />
                </div>
            </section>

            {/* How it works */}
            <section className="fp-section fp-how">
                <h2>How Featured Profile Works?</h2>
                <div className="fp-grid">
                    <div>
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-featured-profile-helps-you-img-1.png" alt="" />
                        <p>Your profile doesn’t get attention as it is not on the top of the page</p>
                    </div>
                    <div>
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-featured-profile-helps-you-img-2-1.png" alt="" />
                        <p>Buy Featured Profile to get more visibility</p>
                    </div>
                    <div>
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/how-featured-profile-helps-you-img-3.png" alt="" />
                        <p>Your profile gets featured to rank top in recruiter search result</p>
                    </div>
                </div>
            </section>

            {/* Best Service */}
            <section className="fp-section fp-best-service">
                <h2>How To Get The Best Of This Service?</h2>
                <ul>
                    <li><span>Frequently login into your account. At least once every week</span></li>
                    <li><span>Update your skills with keywords to match recruiter needs</span></li>
                    <li><span>Make sure profile completion is 100%</span></li>
                </ul>
            </section>

            {/* What You Get */}
            <section className="fp-section fp-what-you-get">
                <h2>What You Will Get?</h2>
                <ul>
                    <li>You are showcased as an active job seeker</li>
                    <li>Good first impression, recruiters check LinkedIn before CV</li>
                    <li>Increase your chances of getting shortlisted</li>
                </ul>
            </section>

            {/* CTA */}
            <section className="fp-section fp-cta">
                <h2>How Featured Profile Works?</h2>
                <ol>
                    <li>Your job application gets prioritized</li>
                    <li>Professional Advisor gets appointed on profile</li>
                    <li>Interviews scheduled on priority</li>
                    <li>Get the most relevant job alerts</li>
                </ol>
                <div className="fp-buttons">
                    <button className="btn-primary">Buy Service ₹7999</button>
                    <button className="btn-outline"
                        onClick={() => setShowPaymentPage(true)}>Click Here to Start</button>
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

export default FeaturedProfile;
