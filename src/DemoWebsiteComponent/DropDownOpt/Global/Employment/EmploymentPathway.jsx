import React, { useEffect, useState } from 'react';
import './EmploymentPathway.css';
import { FaAccessibleIcon, FaKeyboard, FaRandom, FaRegSun} from 'react-icons/fa';
import PaymentPage from '../../../../Payment/PaymentPage';

const EmploymentPathway = () => {

    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, []);

    const [showPaymentPage, setShowPaymentPage] = useState(false);

    // Show payment page when button is clicked
    if (showPaymentPage) {
        return <PaymentPage onBack={() => setShowPaymentPage(false)} />;
    }

    return (
        <div className="ep-container">
            <div className="ep-header-bg">
                <div className="ep-header-content">
                    <h1>Employment Pathway</h1>
                    <p style={{ color: 'white' }}>Search all the open positions on the web. Get your own personalized salary estimate.</p>
                </div>
            </div>

            <div className="ep-section ep-key-features">
                <h2>Key Features</h2>
                <div className="ep-features-list">
                    <div>
                        <div><FaRandom size={35} /></div>
                        <p>Rank higher in search results</p>
                    </div>
                    <div>
                        <div><FaAccessibleIcon size={35} /></div>
                        <p>Be accessible to More recruiters</p>
                    </div>
                    <div>
                        <div><FaKeyboard size={35} /></div>
                        <p>Right keywords for better selection</p>
                    </div>
                    <div>
                        <div><FaRegSun size={35} /></div>
                        <p>Get recruiter attention with professional resume</p>
                    </div>
                </div>
            </div>

            <div className="ep-section ep-highlight-profile">
                <h2>Highlight your Profile directly infront of Recruiter</h2>
                <div className="ep-highlight-content">
                    <ul>
                        <li>Highlight your education background and key skills</li>
                        <li>Use relevant Keywords in a way that recruiters look for in your profile</li>
                        <li>Helps you to create a strong professional network</li>
                    </ul>
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/g2.jpg" alt="Recruiter meeting" />
                </div>
            </div>

            <h2>Why Your profile might goes unnoticed in recruiter search?</h2>
            <div className="ep-section ep-profile-unnoticed">
                <div className="unotices">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/career-booster-benefitType1-1.png" alt="" />
                </div>
                <div className="unoticed-lines">
                    <ul>
                        <li>Use of Keywords in a way that Application Tracker ranks you</li>
                        <li>Get professionally written resume which helps you get your dream job</li>
                        <li>You are showcased as an active job seeker who is keenly looking</li>
                    </ul>
                </div>

            </div>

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
            <h2>Employment Pathway Benefits ?</h2>
            <div className="ep-section ep-benefits">
                {/* <div className="ben-info"> */}
                <ul>
                    <li>Increase your chances of getting shortlisted in an interview</li>
                    <li>Use of Keywords in a way that Application Tracker ranks you</li>
                    <li>Highlight your education background and key skills</li>
                </ul>
                {/* </div> */}
                <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/resume-highlighter-benefitType1-1.png" alt="" width={300} />
            </div>

            <div className="ep-section ep-how-it-works">
                <h2>How Employment Pathway Works?</h2>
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


            <div className="ep-section ep-what-you-get">
                <h2>What You Will Get?</h2>
                <ul>
                    <li>Place your request as per your experience level and we’ll match you with a professional writer who’s experienced in your industry</li>
                    <li>Good first impression, recruiters search your linkedin profile first before even opening your CV</li>
                    <li>Stronger linkedin profile leads to strong professional network</li>
                </ul>
                <img src="https://careerbuilderind.com/wp-content/uploads/2021/02/store-keeper-1200x800.jpg" />
            </div>

            <div className="ep-section ep-activation">
                <h2>Employment Pathway Service Activation</h2>
                <div className="ep-activation-steps">
                    <div>
                        <p>1. Profile Design by expert content writer (Visual and Text Format).</p>
                        <p>2. Relationship Manager (20+ year Exp.) will get appointed on profile.</p>
                        <p>3. Interviews will get scheduled on priority.</p>
                        <p>4. All update related to profile will get shared on mail.</p>
                    </div>
                    <div className="ep-activation-buttons">
                        <button className="ep-buy-btn">Buy Service ₹6899</button>
                        <button className="ep-start-btn"
                        onClick={() => setShowPaymentPage(true)}>
                            Click here to start Service</button>
                    </div>
                </div>
            </div>
            
        </div>
    );
}

export default EmploymentPathway;
