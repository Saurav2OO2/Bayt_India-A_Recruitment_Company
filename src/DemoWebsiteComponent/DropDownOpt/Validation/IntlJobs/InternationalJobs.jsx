import React, { useEffect, useState } from "react";
import "./InternationalJobs.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaRegFileAlt, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const InternationalJobs = () => {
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
            <section className="hero-edu-intl">
                <div className="hero-content" style={{ color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.6)', padding: '20px', borderRadius: '10px' }}>
                    <h1>
                        Internatioanl <span>Jobs</span>
                    </h1>
                    <p style={{ color: 'white' }}>Lets Work Together to Explore the International Job Opportunity</p>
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
                    <h2>You will need a visa to enter Any International Country
                    </h2>
                    <h4>
                        You will need a visa to enter any developed countries if you are holding a travel document issued by this country.  However, please note that holders of diplomatic, official and service passports do not need a visa for entry.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2025/03/e-visa-countries-for-indians-1024x684.jpg"
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>International Job Assistance Service
                    </h2>
                    <h4>
                        The world is full of opportunities but finding the right one at the right time takes skill. Zip Recruiter Job Search Services* follow a thorough process to ensure our clients have the highest chance of landing a job abroad# as quickly as possible. Our team of job search experts have cross-industry knowledge and can help you become visible to recruiters across the world.

                        We currently offer job search services* for the USA, UK, Canada, Australia, Germany, UAE, Singapore and New Zealand. Talk to us to discover how we can help you.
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
                    <h2>Important Aspects of Finding a Job Abroad
                    </h2>
                    <h4>
                        The first thing to do if you are looking to work abroad is to find a job. Then, you will need to find a sponsor for your visa or apply for your visa. Once you get your visa, you can move to the country.

                        You can take the help of international job search services* to help you land a job. They will help you with how, when, where to apply, interaction with employers, visa sponsorship and every other detail.

                        Before you start your international job hunt, you must choose the right jobs and companies; you will also have to find out if companies are willing to sponsor your work visa. Zero in on countries where there are better opportunities for your qualifications and where it is easy to get a visa.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2025/03/Indian-Passport-1024x768.jpg"
                    />
                </div>
            </section>

            {/* What You Get */}
            <section className="what-you-get-edu">
                <h2>Important Steps to Find a Job Abroad</h2>
                <ul>
                    <li>Find out if you are eligible to work in your target countries</li>
                    <li>Assess if your profile is in demand or not
                    </li>
                    <li>Obtain a work permit if you will need one
                    </li>
                    <li>Search for jobs
                    </li>
                    <li>Make use of social platforms like LinkedIn to apply for jobs
                    </li>
                    <li>Research companies where you want to work
                    </li>
                    <li>Network with family and friends in the country you wish to work
                    </li>
                </ul>
                <img
                    src="https://careerbuilderind.com/wp-content/uploads/2025/03/istockphoto-1647858097-612x612-1.jpg"
                    alt="What You Get"
                />
            </section>

            {/* Service Activation */}
            <section className="service-activation">
                <h2>International Job Search Services Process
                </h2>
                <div className="activation-container">
                    <div className="activation-image">
                        <img
                            src="https://careerbuilderind.com/wp-content/uploads/2025/03/images.jpg"
                            alt="Service Activation"
                        />
                    </div>
                    <div className="activation-info">

                        <p>Over the years we have fine-tuned our job search services* in order to increase your success rate. Our approach to helping you find a job abroad# consists of:
                        </p>

                        <ol>
                            <li><b>Job Search Strategy Report:</b> Our experts create a comprehensive report analysing you and positioning your profile in your target country</li>
                            <li><b>Opportunity research:</b> We identify industry trends and job sources to ensure we attract more job offers for you. We also help you improve and strengthen your profile on different platforms</li>
                            <li><b>Job Applications:</b> We register your profile on various portals and job sites and apply to all relevant job postings on your behalf
                            </li>
                        </ol>
                        <p>
                            We are committed to helping you find a job abroad#. Our ecosystem of services ensures you always have the support you need, every step of the way.
                        </p>

                        <div className="activation-buttons">
                            <button className="btn-primary">Ask Your Consultant to Proceed @ ₹88,654</button>
                            <button className="btn-tertiary" onClick={() => setShowPaymentPage(true)}>
                                Click Here to Start Service
                            </button>
                        </div>
                    </div>
                </div>
                <br />
                <br />
            </section>

            {/* Service Activation */}
            <section className="service-activation">
                <h2 style={{color: 'blueviolet'}}>International Job Search Profile Closer Services Process
                </h2>
                <div className="activation-container">
                    <div className="activation-image">
                        <img
                            src="https://careerbuilderind.com/wp-content/uploads/2025/03/images.jpg"
                            alt="Service Activation"
                        />
                    </div>
                    <div className="activation-info">

                        <p>Over the years we have fine-tuned our job search services* in order to increase your success rate. Our approach to helping you find a job abroad# consists of:
                        </p>

                        <ol>
                            <li><b>Job Search Strategy Report:</b> Our experts create a comprehensive report analysing you and positioning your profile in your target country</li>
                            <li><b>Opportunity research:</b> We identify industry trends and job sources to ensure we attract more job offers for you. We also help you improve and strengthen your profile on different platforms</li>
                            <li><b>Job Applications:</b> We register your profile on various portals and job sites and apply to all relevant job postings on your behalf
                            </li>
                        </ol>
                        <p>
                            We are committed to helping you find a job abroad#. Our ecosystem of services ensures you always have the support you need, every step of the way.
                        </p>

                        <div className="activation-buttons">
                            <button className="btn-primary">Ask Your Consultant to Proceed @ ₹88,654</button>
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

export default InternationalJobs;