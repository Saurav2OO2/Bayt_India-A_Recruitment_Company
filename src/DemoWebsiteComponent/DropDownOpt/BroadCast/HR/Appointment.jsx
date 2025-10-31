import React, { useEffect, useState } from "react";
import "./Appointment.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const Appointment = () => {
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
            <section className="hr-hero">
                <div className="sm-hero-content">
                    <h1>HR Appointment On Profile</h1>
                </div>
            </section>

            {/* Features */}
            <section className="sm-features">
                <h2>What Makes us Unique?</h2>
                <p>Seamless Process. Thorough Screening. Accurate Results.</p>
                <div className="sm-feature-grid">
                    <div className="sm-feature-card">
                        <FaShieldAlt size={40} />
                        <h4>Service Activation</h4>
                        <p>Activate the service as suggested by our team</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUniversity size={40} />
                        <h4>Customize</h4>
                        <p>Customize checks to your specific needs</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaClipboardCheck size={40} />
                        <h4>Liaise</h4>
                        <p>Liaise with a dedicated account manager</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUserGraduate size={40} />
                        <h4>Request & Checks</h4>
                        <p>Submit documents for verification</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaSortNumericDownAlt size={40} />
                        <h4>Download Report</h4>
                        <p>View & download reports from your dashboard</p>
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
                    <h2>Why HR Appointment Required ?
                    </h2>
                    <p>
                        An “HR appointment” on a profile typically refers to <mark>a section within an employee’s online profile on a company’s HR system where their basic employment details are stored, including their job title, start date, department, contact information, and other relevant information related to their position within the company;</mark> essentially, it’s a digital record of their employment status.
                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/Social-media.png" alt="Social Media Check" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>HR Appointment By Career Builder</h2>
                    <p>
                        We using online profiles can be very revealing with both positive and negative content being shared in what is a very public domain. The content on social media profiles can share a lot of deflects information, but it can also give a unique insight into a job applicant. Some information can be used to a hiring decision, while others cannot. Employers must remain compliant and take great care when revealing to information about a candidate’s private life.

                        With  social media background screening becoming more common in the hiring process, it is very important that employers develop a clear policy towards the use of online networks for recruitment purposes. Info Quest usually takes the form of numerous accounts on platforms like Facebook, Twitter, Tumbler, Instagram, and others. These accounts are a store of information on an applicant’s beliefs, attitudes, and behaviors. You can learn a lot about an applicant by checking out their social media profiles in social media

                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/h91.jpg" alt="Employer Verification" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>What Is Included In HR Appointment</h2>
                    <ul><b>Purpose:</b>
                        <li>
                            <b>Streamlining HR processes: </b>
                            Provides a centralized location to access employee information for various HR needs.
                        </li>
                        <li>
                            <b>Employee self-service: </b>
                            Allows employees to view and update personal details as needed.
                        </li>
                    </ul>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/employment.jpg" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Importance of a HR Appointment Services
                    </h2>
                    <ul>
                        <li>
                            Social Media Background Screening Services is useful to learn more about a Candidate. The primary use of social media background screening is to find out more about a potential new hire.
                        </li>
                        <li>
                            It’s easy for a candidate to act a certain way while speaking with characteristics from your company. However, a candidate’s social media profile often provides a much deeper awareness into how a candidate truly behaves.
                        </li>
                        <li>
                            On the other hand, social media background screening is a much faster and less costly solution. Social media background screening doesn’t require waiting for other parties.
                        </li>
                        <li>
                            A social media background check is not simply performed to find false information about candidates. Instead, social media background screening also helps you learn about a candidate’s positive habit.
                        </li>
                        <li>
                            No employee wants to deal with a bitter work environment. This can lead to terrible outcomes for business including employee turnover and potential action.
                        </li>
                        <li>
                            To solve this problem, employers must ensure they aren’t hiring potentially dangerous candidates. Social media background screening helps to ensure candidates with controversial opinions or backgrounds don’t enter your workplace.
                        </li>
                    </ul>
                </div>
            </section>

            {/* Service Activation */}
            <section className="sm-activation">
                <h2>HR Appointment National Services</h2>
                <div className="sm-activation-grid">
                    <div className="sm-activation-image">
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/g1.jpg" alt="Activation" />
                    </div>
                    <div className="sm-activation-info">
                        <p>Start your HR Appointment Service and gain trust of your employers. Any company wants to hire a trustworthy and reliable employee and this can only be done after connect your profile with HR and Top management of company via linkedin connection.
                        </p>
                        <ol>
                            <li>100% Safe and Secured
                            </li>
                            <li>Instant profile replacement
                            </li>
                            <li>Great for your upcoming career
                            </li>
                            <li>Easily accepted worldwide by companies
                            </li>
                        </ol>
                        <div className="sm-activation-buttons">
                            <button className="sm-btn-primary">Activate My Service Now! ₹1,25,000</button>
                            <button className="sm-btn-secondary" onClick={() => setShowPaymentPage(true)}>Click Here to Start Service</button>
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

export default Appointment;