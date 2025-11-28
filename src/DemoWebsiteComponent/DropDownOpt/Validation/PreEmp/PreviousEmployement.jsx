import React, { useEffect, useState } from "react";
import "./PreviousEmployement.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaRegFileAlt, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const PreviousEmployement = () => {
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
            <section className="hero-edu-pe">
                <div className="hero-content" style={{ color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.6)', padding: '20px', borderRadius: '10px' }}>
                    <h1>
                        Previous Employement Verification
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
                    <h2>What Is Previous Employment Verification?
                    </h2>
                    <h4>
                        When you are filling out a job application or applying for unemployment benefits, you may be asked for your employment history. This is a list of all the jobs you have held, including the companies you have worked for, job titles, and dates of employment.


                        In some cases, the hiring manager may only be interested in where you worked most recently. In others, the company may want an extensive employment history going back many years.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/jobs_660x450_060319101227.jpg"
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>Why Do Employers Need To Verify Employment History?
                    </h2>
                    <h4>
                        In some cases, the hiring manager may only be interested in where you worked most recently. In others, the company may want an extensive employment history going back many years.

                        If you’ve been working for a long time, this may sound like a daunting task, but it is something you can recreate yourself even if you don’t remember exactly when you worked at each job. Once you’ve confirmed the details, you can keep track of subsequent positions moving forward, so it will be easier to provide the information to prospective employers. Here’s when you’ll need to be able to provide your employment history, how to collect the information if you’re missing details, and the best way to keep track of your employment record.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/h91.jpg"
                    />
                </div>
            </section>

            {/* Why Verification Matters */}
            <section className="why-verification">
                <h2>Why Choose Education Verification?</h2>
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

            {/* Service Activation */}
            <section className="service-activation">
                <h2>Previous Employment Verification Services
                </h2>
                <div className="activation-container">
                    <div className="activation-image">
                        <img
                            src="https://media.istockphoto.com/id/650066898/photo/asian-man-working-at-a-comptuer.jpg?s=612x612&w=0&k=20&c=kfWQXrYMm-1EUogGJAT4ZLr1GI6nc-5QWc1-n2TZ5nM="
                            alt="Service Activation"
                        />
                    </div>
                    <div className="activation-info">

                        <p>Start your employment  verification and gain trust of your employers. Any company wants to hire a trustworthy and reliable employee and this can only be done after you submit your background verification report.</p>

                        <ol>
                            <li>100% Safe and Secured
                            </li>
                            <li>Instant profile replacement
                            </li>
                            <li>Great for your upcoming career</li>
                            <li>Easily accepted worldwide by companies</li>
                        </ol>

                        <div className="activation-buttons">
                            <button className="btn-primary">Buy Verification ₹18,999</button>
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

export default PreviousEmployement;