import React, { useEffect, useState } from "react";
import "./Reimbursement.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const Reimbursement = () => {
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
            <section className="rbs-hero">
                <div className="sm-hero-content">
                    <h1>Reimbursement</h1>
                </div>
            </section>

            {/* Features */}
            <section className="sm-features">
                <h2>Reimbursement is Important for Refund</h2>
                <div className="sm-feature-grid">
                    <div className="sm-feature-card">
                        <FaShieldAlt size={40} />
                        <h4>Step 1</h4>
                        <p>Purchase the Service</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUniversity size={40} />
                        <h4>Step 2</h4>
                        <p>Get Invoice</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaClipboardCheck size={40} />
                        <h4>Step 3</h4>
                        <p>Generate Reimbursement ID</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUserGraduate size={40} />
                        <h4>Step 4</h4>
                        <p>Get Reimbursement Letter</p>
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
                    <h2>Higher threshold for registration?</h2>
                    <p>
                        GST is a comprehensive indirect tax that was designed to bring indirect taxation under one umbrella. More importantly, it is going to eliminate the cascading effect of tax that was evident earlier.

                        Cascading tax effect can be best described as ‘Tax on Tax’. Let us take this example to understand what is Tax on Tax.
                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/Image-consulting-1024x555.jpg" alt="Social Media Check" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Bridging the Gap</h2>
                    <p>
                        Due to varied reasons, students who have graduated freshly out of college, as well as those who have earned a year or 2 experiences in their respective education field are unable to find a job for themselves. This has led to a huge gap between the firms and talents.

                        We plays a crucial role in linking the needy with the needful. They help in assisting individuals in finding right job which does justice to their area of study and expertise. In addition, they assist companies to find the right employee for their firm by initializing all the process usually carried out by the firms and forwarding the profiles of those who perfectly fit the bill.
                    </p>
                </div>
            </section>


            {/* Service Activation */}
            <section className="sm-activation">
                <h2>Reimbursement ID Payment</h2>
                <div className="sm-activation-grid">
                    <div className="sm-activation-image">
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/strategy-consulting-440x440pxl-v2.jpg" alt="Activation" />
                    </div>
                    <h3>Generate Reimbursement ID Now!</h3>
                    <div className="sm-activation-info">
                        <p>
                            Earlier, in the VAT structure, any business with a turnover of more than Rs 5 lakh (in most states) was liable to pay VAT. Please note that this limit differed state-wise. Also, service tax was exempted for service providers with a turnover of less than Rs 10 lakh.

                            Under GST regime, however, this threshold has been increased to Rs 20 lakh, which exempts many small traders and service providers.
                        </p>
                        <div className="sm-activation-buttons">
                            <button className="sm-btn-primary">Ask Your Co-ordinator to pay for Reimbursement ID</button>
                            <button className="sm-btn-secondary" onClick={() => setShowPaymentPage(true)}>Click Here to Pay</button>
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

export default Reimbursement;