import React, { useEffect, useState } from "react";
import "./EductionVerification.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaRegFileAlt, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const EducationVerification = () => {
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
            <section className="hero-edu">
                <div className="hero-content" style={{ color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.6)', padding: '20px', borderRadius: '10px' }}>
                    <h1>
                        Education <span>Verification</span>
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
                    <h2>What Is An Education Background Check?</h2>
                    <h4>
                        An education background check is a process used by employers to confirm the education, training, or certification claims of candidates and to identify any potential discrepancies. Often performed by consumer reporting agencies (CRAs), education background checks can be used to check applicants’ attendance at high schools, universities, and vocational schools, and verify degrees earned.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/education-scaled-1-1536x1152.jpg"
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>Why Do Employers Need To Verify Education?</h2>
                    <h4>
                        Employers need to verify education because, for many positions, formal education is a foundational indication of an applicant’s ability to do the job. You’ll want to verify that candidates have the knowledge, skills and abilities to perform job functions. Educational background is one key indicator that they do.

                        Employers conduct education background checks to build a trustworthy team, protect their companies’ reputations, and verify that employees are qualified for the positions they’re hiring for. If not, your organization could be subject to liability.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/image13.png"
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>What Is Included In An Education Background Check?</h2>
                    <h4>
                        An education background check shows whether the educational claims that a candidate has made on their application or resume can be verified, and identifies potential discrepancies before you hire. This will encompass verifying the school attended, dates attended, degree or certificate (e.g. Bachelor’s or Master’s degrees, etc.) earned, and in some cases may include honors achieved, areas of study, and GPA.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/63d7b6b2b5ac29768d6309db_World-of-Education-Verification.png"
                    />
                </div>
            </section>

            {/* Why Verification Matters */}
            <section className="why-verification">
                <h2>Why Choose Education Verification?</h2>
                <div className="why-grid">
                    <div className="why-card">
                        <p>Gain recruiter confidence with proof of authenticity</p>
                    </div>
                    <div className="why-card">
                        <p>Stand out in a competitive job market</p>
                    </div>
                    <div className="why-card">
                        <p>Prevent disqualification due to fake degree concerns</p>
                    </div>
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>Education Checks</h2>
                    <h3>The Importance Of Education Background Checks</h3>
                    <h4>
                        An Education Verification search confirms the education, degree, training, or certification claims of a candidate are true and identifies potential discrepancies before you hire. Sometimes referred to as an Education Background Check or an Education Check, this service is used to confirm educational experience at high schools, universities, colleges, and vocational schools.
                        <br />
                        <br />
                        <ul>
                            <li>Education Verifications help :
                                Hire qualified, educated candidates more quickly.</li>
                            <li>Mitigate risk of hiring a candidate with false education credentials.</li>
                            <li>Protect organization against liability claims.</li>
                            <li>Comply with federal, state, local and industry regulations.</li>
                        </ul>
                    </h4>
                </div>
                <div className="video-container">
                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/Q3pAX_APC44"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>

            </section>

            {/* Service Activation */}
            <section className="service-activation">
                <h2>Premium Education Verification Services</h2>
                <div className="activation-container">
                    <div className="activation-image">
                        <img
                            src="https://img.freepik.com/free-photo/university-graduates-throwing-hats-air_23-2148201833.jpg"
                            alt="Service Activation"
                        />
                    </div>
                    <div className="activation-info">

                        <p>Employers need to verify education because, for many positions, formal education is a foundational indication of an applicant’s ability to do the job. You’ll want to verify that candidates have the knowledge, skills and abilities to perform job functions. Educational background is one key indicator that they do.</p>
                        
                        <ol>
                            <li>100% safe and secured payments</li>
                            <li>Quick and superfast verification report</li>
                            <li>Super easy on boarding process</li>
                        </ol>

                        <div className="activation-buttons">
                            <button className="btn-primary">Buy Verification ₹37,974</button>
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

export default EducationVerification;