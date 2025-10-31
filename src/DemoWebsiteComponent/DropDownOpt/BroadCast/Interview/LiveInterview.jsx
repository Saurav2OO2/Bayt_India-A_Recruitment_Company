import React from 'react';
import { useState, useEffect } from 'react';
import './LiveInterview.css';
import PaymentPage from '../../../../Payment/PaymentPage';

const LiveInterviewProgram = () => {

    const [showPaymentPage, setShowPaymentPage] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (showPaymentPage) {
        return <PaymentPage onBack={() => setShowPaymentPage(false)} />;
    }

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay-live-interview">
                    <div className="container">
                        <h1 className="hero-title">Experience Interview with Industry Experts</h1>
                        <p className="hero-subtitle"
                        style={{ color: 'white', fontSize: '20px', marginTop: '20px' }}>
                            We are ready to help you! You can ask questions, express your thoughts
                        </p>
                        <p
                        style={{ color:'white'}}>Live | On-demand | Anywhere</p>
                        <br />
                    </div>
                </div>
            </section>

            {/* What Makes Us Unique */}
            <section className="unique-section">
                <div className="container">
                    <h2 className="section-title">What Makes us Unique?</h2>
                    <p className="section-subtitle">We are pioneers in the industry</p>

                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="icon-circle">📋</div>
                            <h3>Comprehensive Feedback</h3>
                            <p>Detailed performance analysis</p>
                        </div>
                        <div className="feature-card">
                            <div className="icon-circle">👥</div>
                            <h3>Industry Expert</h3>
                            <p>Learn from professionals</p>
                        </div>
                        <div className="feature-card">
                            <div className="icon-circle">💻</div>
                            <h3>Live Interview Experience</h3>
                            <p>Real-time practice sessions</p>
                        </div>
                        <div className="feature-card">
                            <div className="icon-circle">🎯</div>
                            <h3>Personalized Approach</h3>
                            <p>Tailored to your needs</p>
                        </div>
                        <div className="feature-card">
                            <div className="icon-circle">📊</div>
                            <h3>Resume/CV Support</h3>
                            <p>Professional guidance</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Advantages Section */}
            <section className="advantages-section">
                <div className="container">
                    <h2 className="section-title">Advantages of Live Interview Program</h2>

                    <div className="advantages-grid">
                        <div className="advantage-item">
                            <div className="advantage-icon">👨‍💼</div>
                            <div className="advantage-content">
                                <h4>Real-World Experience</h4>
                                <p>Practice with actual interview scenarios</p>
                            </div>
                        </div>
                        <div className="advantage-item">
                            <div className="advantage-icon">💬</div>
                            <div className="advantage-content">
                                <h4>Immediate Feedback</h4>
                                <p>Get instant insights on your performance</p>
                            </div>
                        </div>
                        <div className="advantage-item">
                            <div className="advantage-icon">🎓</div>
                            <div className="advantage-content">
                                <h4>Skill Development</h4>
                                <p>Improve communication and presentation</p>
                            </div>
                        </div>
                        <div className="advantage-item">
                            <div className="advantage-icon">📈</div>
                            <div className="advantage-content">
                                <h4>Confidence Building</h4>
                                <p>Reduce anxiety and build self-assurance</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="benefits-section">
                <div className="container">
                    <h2 className="section-title">Benefits of Live Interview Program</h2>

                    <div className="benefits-grid">
                        <div className="benefit-card">
                            <div className="benefit-icon">✉️</div>
                            <h4>Personalized Experience</h4>
                            <p>Tailored sessions based on your career goals and skill level</p>
                        </div>
                        <div className="benefit-card">
                            <div className="benefit-icon">📝</div>
                            <h4>Expert Guidance</h4>
                            <p>Learn from industry professionals with years of experience</p>
                        </div>
                        <div className="benefit-card">
                            <div className="benefit-icon">🎯</div>
                            <h4>Targeted Practice</h4>
                            <p>Focus on specific areas that need improvement</p>
                        </div>
                        <div className="benefit-card">
                            <div className="benefit-icon">👤</div>
                            <h4>Career Advancement</h4>
                            <p>Increase your chances of landing your dream job</p>
                        </div>
                    </div>

                    <div className="benefits-secondary-grid">
                        <div className="benefit-card-secondary">
                            <div className="benefit-icon-secondary">🌐</div>
                            <h4>Flexible Scheduling</h4>
                            <p>Book sessions at your convenience</p>
                        </div>
                        <div className="benefit-card-secondary">
                            <div className="benefit-icon-secondary">💡</div>
                            <h4>Industry Insights</h4>
                            <p>Stay updated with current trends</p>
                        </div>
                        <div className="benefit-card-secondary">
                            <div className="benefit-icon-secondary">🏢</div>
                            <h4>Company-Specific Prep</h4>
                            <p>Prepare for specific organizations</p>
                        </div>
                        <div className="benefit-card-secondary">
                            <div className="benefit-icon-secondary">🏠</div>
                            <h4>Comfortable Environment</h4>
                            <p>Practice from anywhere you feel at ease</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Live Interview Program Details */}
            <section className="program-details-section">
                <div className="container">
                    <div className="program-image-wrapper">
                        <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800" alt="Interview" className="program-image" />
                    </div>

                    <div className="program-content">
                        <h3>Live Interview Program</h3>
                        <p>
                            Our comprehensive program simulates real interview scenarios. Work with industry experts to refine your skills,
                            receive personalized feedback, and gain the confidence needed to excel in any interview setting. From technical
                            interviews to behavioral assessments, we cover it all.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interview Process */}
            <section className="process-section">
                <div className="container">
                    <div className="process-content">
                        <div className="process-image">
                            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600" alt="Professional" />
                        </div>
                        <div className="process-text">
                            <h3>Professional Interview Preparation</h3>
                            <p>
                                Join thousands of successful candidates who have transformed their interview skills through our program.
                                Our expert-led sessions provide actionable insights and proven strategies.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Importance Section */}
            <section className="importance-section">
                <div className="container">
                    <h2 className="section-title">Importance of Live Interview Program Services</h2>

                    <div className="importance-content">
                        <p className="importance-text">
                            In today's competitive job market, standing out requires more than just qualifications. Our Live Interview Program
                            provides the edge you need to succeed. Through realistic simulations, expert feedback, and personalized coaching,
                            we help you develop the skills and confidence necessary to excel in any interview situation.
                        </p>
                    </div>
                </div>
            </section >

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

            {/* Why Choose Us */}
            < section className="why-choose-section" >
                <div className="container">
                    <h2 className="section-title">Why Live Interview Program through us?</h2>

                    <div className="why-choose-grid">
                        <div className="why-card">
                            <h4>📚 Comprehensive Preparation</h4>
                            <p>Cover all aspects of interview preparation from technical to behavioral</p>
                        </div>
                        <div className="why-card">
                            <h4>👨‍🏫 Expert Mentors</h4>
                            <p>Learn from professionals working in top companies</p>
                        </div>
                        <div className="why-card">
                            <h4>🎯 Personalized Approach</h4>
                            <p>Every session is tailored to your specific needs and goals</p>
                        </div>
                        <div className="why-card">
                            <h4>💪 Build Confidence</h4>
                            <p>Overcome interview anxiety through practice and support</p>
                        </div>
                    </div>
                </div>
            </section >

            {/* How It Works */}
            < section className="how-it-works-section" >
                <div className="container">
                    <h2 className="section-title">How Does it work?</h2>

                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-icon">📝</div>
                            <h4>Register for the Course</h4>
                            <p>Sign up and choose your interview program</p>
                        </div>
                        <div className="step-card">
                            <div className="step-icon">📅</div>
                            <h4>Book a Live Session</h4>
                            <p>Schedule at your convenient time</p>
                        </div>
                        <div className="step-card">
                            <div className="step-icon">🎯</div>
                            <h4>Attend the Interview</h4>
                            <p>Practice with industry experts</p>
                        </div>
                        <div className="step-card">
                            <div className="step-icon">📊</div>
                            <h4>Get Detailed Feedback</h4>
                            <p>Receive comprehensive evaluation</p>
                        </div>
                    </div>

                    <div className="additional-steps">
                        <div className="step-item">
                            <strong>Profile Evaluation:</strong> Complete assessment of your background
                        </div>
                        <div className="step-item">
                            <strong>Mock Sessions:</strong> Multiple practice rounds available
                        </div>
                        <div className="step-item">
                            <strong>Interview Strategy:</strong> Personalized game plan
                        </div>
                        <div className="step-item">
                            <strong>Post-Session Support:</strong> Ongoing guidance and tips
                        </div>
                    </div>
                </div>
            </section >

            {/* Services Tech Stack */}
            < section className="tech-stack-section" >
                <div className="container">
                    <h2 className="section-title">Various Tech Stack Experts</h2>

                    <div className="tech-images-grid">
                        <div className="tech-image-card">
                            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400" alt="Team Discussion" />
                            <h4>Technical Interviews</h4>
                            <p>DSA, System Design & More</p>
                        </div>
                        <div className="tech-image-card">
                            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400" alt="Team Meeting" />
                            <h4>HR & Behavioral</h4>
                            <p>Soft Skills Assessment</p>
                        </div>
                        <div className="tech-image-card">
                            <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400" alt="Collaboration" />
                            <h4>Domain Specific</h4>
                            <p>Industry Focused Sessions</p>
                        </div>
                    </div>

                    <div className="tech-additional-grid">
                        <div className="tech-card-small">
                            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400" alt="Team Work" />
                            <h4>Group Discussion</h4>
                            <p>GD Preparation Sessions</p>
                        </div>
                        <div className="tech-card-small">
                            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400" alt="Team Success" />
                            <h4>Case Studies</h4>
                            <p>Business Problem Solving</p>
                        </div>
                        <div className="tech-card-small">
                            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400" alt="Professional Team" />
                            <h4>Leadership Rounds</h4>
                            <p>Executive Interview Prep</p>
                        </div>
                    </div>
                </div>
            </section >

            {/* CTA Section */}
            < section className="final-cta-section" >
                <div className="container">
                    <div className="cta-card">
                        <h2>Why wait? Start Now!</h2>
                        <p>Start Your Journey to Interview Success Today</p>
                        <button className="cta-button-large">Buy Service at ₹16,999</button>
                        <br />
                        <br />
                        <button className="cta-button-large"
                            onClick={() => setShowPaymentPage(true)}>Click here to start service</button>
                    </div>
                </div>
            </section >
            <br />
            <br />
            <br />
            <br />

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
        </div >
    );
};

export default LiveInterviewProgram;