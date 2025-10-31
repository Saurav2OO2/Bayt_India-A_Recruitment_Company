import React, { useEffect, useState } from "react";
import "./BackgroundVerification.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const BackGroundVerification = () => {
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
            <section className="hero-edu-bgv">
                <div className="hero-content" style={{ color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.6)', padding: '20px', borderRadius: '10px' }}>
                    <h1>
                        Background Verification Services by 3rd party clients
                    </h1>
                    <p style={{ color: 'white' }}>Authenticate your qualifications and stand out to recruiters with verified credentials.</p>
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
                    <h2>What Is Background Verification?
                    </h2>
                    <h4>
                        An Employee Background verification process is a thorough screening of a candidate’s work history, education background and degrees, academic certificates, legal records, and sometimes credit scores.

                        The company runs a background check on one’s resume/CV, once all the interview rounds are qualified by the employee. An employee background check is a review of a person’s commercial, criminal, employment, and/or financial records. Many employers conduct background checks on job candidates. Some employers conduct checks after they have hired an employee
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/background-check-sources.png"
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>Why Do Employers Need To Verify Background History?
                    </h2>
                    <h4>
                        This is an investment as background checks help in safeguarding organizational assets, promoting safety at the workplace, reducing turnover owing to right hiring, safeguarding company reputation, avoiding legal action and inspiring confidence in customers and shareholders.

                        As per the survey of the Executives involved in background verification, IT and ITES, banking and financial services and FMCG sectors are way ahead of their peers in other sectors such as telecommunications, manufacturing, retail, hospitality, healthcare, travel, education and entertainment.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/background-check.jpg"
                    />
                </div>
            </section>

            {/* Why Verification Matters */}
            <section className="why-verification">
                <h2>Key Takeaways
                </h2>
                <div className="why-grid">
                    <div className="why-card">
                        <p>When you’re applying for jobs or unemployment benefits, you’ll need an accurate list of your employment history.
                        </p>
                    </div>
                    <div className="why-card">
                        <p>You can recreate your work history for free using federal and state government resources.
                        </p>
                    </div>
                    <div className="why-card">
                        <p>You don’t need to include all the jobs you’ve held on applications or your resume, but you should have information available if a prospective employer requests it.
                        </p>
                    </div>
                    <div className="why-card">
                        <p>An easy way to keep track of your work history is to keep your resume and LinkedIn profile current.
                        </p>
                    </div>
                </div>
            </section>

            {/* What You Get */}
            <section className="what-you-get-edu">
                <h2>Reasons why Employers need Background Checks
                </h2>
                <p>
                    Background checks help you build a team you can trust, while also mitigating risk and protecting your company’s reputation. Using pre-employment background screening during your hiring process helps you:
                </p>
                <ul>
                    <li>Make fair, informed decisions and hire qualified candidates
                    </li>
                    <li>Maintain a safe work environment and protect company assets
                    </li>
                    <li>Protect your organization against liability claims
                    </li>
                    <li>Comply with federal, state, local, and industry regulations
                    </li>
                </ul>
                <img
                    src="https://careerbuilderind.com/wp-content/uploads/2023/06/Background-verification.jpg"
                    alt="What You Get"
                />
            </section>


            {/* Service Activation */}
            <section className="service-activation">
                <h2>Background Verification Services
                </h2>
                <div className="activation-container">
                    <div className="activation-image">
                        <img
                            src="https://careerbuilderind.com/wp-content/uploads/2023/05/slider6.png"
                            alt="Service Activation"
                        />
                    </div>
                    <div className="activation-info">

                        <p>
                            Start your background verification and gain trust of your employers. Any company wants to hire a trustworthy and reliable employee and this can only be done after you submit your background verification report.
                        </p>

                        <ol>
                            <li>100% Safe and Secured</li>
                            <li>Instant profile replacement</li>
                            <li>Great for your upcoming career</li>
                            <li>Easily accepted worldwide by companies
                            </li>
                        </ol>

                        <div className="activation-buttons">
                            <button className="btn-primary">Buy Verification ₹26,790</button>
                            <button className="btn-tertiary" onClick={() => setShowPaymentPage(true)}>
                                Click Here to Start Service
                            </button>
                        </div>
                    </div>
                </div>
                <br />
                <br />
            </section>
        </div>
    );
};

export default BackGroundVerification;