import React, { useEffect, useState } from "react";
import "./ConsultantPrep.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const ConsultantPrep = () => {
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
            <section className="cp-hero">
                <div className="sm-hero-content">
                    <h1>Preparation By Consultant</h1>
                    <p>Get your dream job faster with us</p>
                </div>
            </section>

            {/* Features */}
            <section className="sm-features">
                <h2>How to get your Dream Job</h2>
                <div className="sm-feature-grid">
                    <div className="sm-feature-card">
                        <FaShieldAlt size={40} />
                        <h4>Step 1</h4>
                        <p>Sign Up with us</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUniversity size={40} />
                        <h4>Step 2</h4>
                        <p>Professional Advisior Appointment </p>
                    </div>
                    <div className="sm-feature-card">
                        <FaClipboardCheck size={40} />
                        <h4>Step 3</h4>
                        <p>Schedule the Interview</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUserGraduate size={40} />
                        <h4>Step 4</h4>
                        <p>Get the Dream Job</p>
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

            <section className="verification-process">
                <div className="process-text">
                    <h2>Check off projects and tasks to get closer to the Dream Job</h2>
                    <h4>
                        Everyone in this world aspires to do something big. Although we all try to do something big, only a few reach their goals. And the only reason is consistency and the right direction. Always remember that your idea or strategy is worth nothing if you don’t execute them and executing in the right direction is even more important than executing. Most people want to get their dream job but don’t know how to speak the same tongue as recruiters. While you were contemplating the question of finding your dream job, we came out with some solutions which you can implement, and who knows, they might help.
                    </h4>
                </div>
                <div className="video-container">
                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/XTjwlGpdGxg"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </section>

            <section className="sm-why-choose">
                <h2>Preparation By Consultant</h2>
                <h4>You must assess yourself to discover your ideal work. What makes you the happiest in the workplace? Make a list of all of the prerequisites for the job you want. These can be related to the employment function, location, culture, hours worked, and income. Because this is your dream, be as specific as possible. You now have a clear picture of your ideal career and may begin your search.
                </h4>
                <div className="sm-why-grid">
                    <div className="sm-why-card">
                        <h3>Step 1</h3>
                        Make a resume tailored to your profession. Your CV should be tailored to the position you’re looking for.
                    </div>
                    <div className="sm-why-card">
                        <h3>Step 2</h3>
                        Make a cover letter that is specific to the company to whom you are submitting it. Use excitement, describe your relevant talents and experience, and provide business data.
                    </div>
                    <div className="sm-why-card">
                        <h3>Step 3</h3>
                        Create an online identity with your complete name. Make a professional website including your portfolio, résumé, and any other information related to your career. Include a professional headshot, contact information, and a biography page.
                    </div>
                    <div className="sm-why-card">
                        <h3>Step 4</h3>
                        Concentrate your employment search on fields in which you have a genuine interest. There’s no use in applying for jobs that don’t match your qualifications. The more time and effort you put into applying for jobs that you are enthusiastic about, the more likely you are to get hired.
                    </div>
                    <div className="sm-why-card">
                        <h3>Step 5</h3>
                        Participate and network. Join leadership and industry-specific groups in your area. Referrals account for the majority of new hiring in big corporations.
                    </div>
                    <div className="sm-why-card">
                        <h3>Step 6</h3>
                        Follow up a week after you’ve submitted your application. Maintain a high level of enthusiasm and interest.
                    </div>
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Strong Profile Preparation By Consultant</h2>
                    <p>
                        A resume is what grabs the attention of all employers and speaks for you even before you speak yourself. To stand out from other applicants, you need a strong resume that matches the job description and highlights your strengths.  Here are some steps to create a stellar resume.
                    </p>
                    <ul>
                        <li>
                            Resume Customization- This is the number one mistake that most people do. Creating one resume for every job automatically reduces your chances of getting selected. Studies show that employers spend even less than two minutes reading your resume. So, if you cannot convey your key point in those two minutes then you might as well not even apply for the job. A resume is the first point of interaction between the employer and you and of course the first impression always makes a lasting impression. So, you need to customize your resume according to the job position you’re applying for.
                        </li>
                    </ul>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/h91.jpg" alt="Social Media Check" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Research About the Company</h2>
                    <p>
                        Your recruiter always researches about you, so why not your research about the company. Before going for an interview, you should be completely confident about what the company does and what your role would be. Create a link between the company’s requirements and how you fit in that role. Instead of telling them what you have in it, tell them what they will have if they hire you. All of this can only happen when you thoroughly research the company and its workings.

                        Thus, we hope that these tips were helpful and you find your dream job found. We wish you good luck with your dream job! Have any doubts regarding your career? Connect with our  experts now to get mentored by the best in the field. Sign up for a free session with us now!
                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/employment.jpg" alt="Social Media Check" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Strong Resume Preparation By Consultant</h2>
                    <p>
                        A resume is what grabs the attention of all employers and speaks for you even before you speak yourself. To stand out from other applicants, you need a strong resume that matches the job description and highlights your strengths.  Here are some steps to create a stellar resume-
                    </p>

                    <ul>
                        <li>
                            Resume Customization- This is the number one mistake that most people do. Creating one resume for every job automatically reduces your chances of getting selected. Studies show that employers spend even less than two minutes reading your resume. So, if you cannot convey your key point in those two minutes then you might as well not even apply for the job. A resume is the first point of interaction between the employer and you and of course the first impression always makes a lasting impression. So, you need to customize your resume according to the job position you’re applying for.
                        </li>
                        <li>
                            Format- Yet another strong tool that people underestimate. Resume format plays an important role in how the employer perceives you. You should choose a professional format for jobs in the corporate sector and may go for some creatives if applying for a job in the fashion, and entertainment industry.
                        </li>
                        <li>
                            Keep it precise- Your resume should be focused and to the point. Remember that more is not always better and you need to be precise in conveying your point. Do not include any extraneous information that doesn’t have anything to do with the job.
                        </li>
                        <li>
                            Include major keywords- No one has the time to read your long paragraphs. So, try to provide as much information as you can with the use of keywords. Those keywords will go a long way in your favor by creating a lasting impact on employers.
                        </li>
                        <li>
                            Don’t fabricate- Resume stands as a mirror for your personality and it should be completely genuine. Many people fabricate their resumes to make their resume stand out but keep in mind that it never works in the interview plus it’s not even ethical.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Networking</h2>
                    <p>
                        People underestimate the power of networking especially when it comes to job search. Success is not measured by the money you have but by the kind of relations you have. Everyone always listens that you should make connections while you are in college. This is one of the most powerful tools in finding your dream job.

                        Most of the new recruitments in big companies happen from referrals. Those connections you make today will benefit you for a lifetime. You can start by joining different leadership and industry-specific clubs.  So, remember to earn people before earning money. Once you have the trust of people, they will go miles for you.
                    </p>
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Internships to Get to Your Dream Job</h2>
                    <p>
                        Internships are the perfect way of gaining real-world exposure and networking opportunities. Internships give you a better understanding of the industry you want to enter, thus helping you maintain your edge while job interviews. Internships help you gain valuable insights into how the daily workings of business work. It also helps you learn a lot about yourself. Internships can be of great help especially when you don’t know what your interest is. It will help you learn about yourself and whether you like that work or not. Everyone wants to hire someone who shows dedication to work and knows some basics about it. internships are a great way of showing your dedication to the work.
                    </p>
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Research About the Company</h2>
                    <p>
                        Your recruiter always researches about you, so why not your research about the company. Before going for an interview, you should be completely confident about what the company does and what your role would be. Create a link between the company’s requirements and how you fit in that role. Instead of telling them what you have in it, tell them what they will have if they hire you. All of this can only happen when you thoroughly research the company and its workings.

                        Thus, we hope that these tips were helpful and you find your dream job found. We wish you good luck with your dream job! Have any doubts regarding your career? Connect with our  experts now to get mentored by the best in the field. Sign up for a free session with us now!
                    </p>
                </div>
            </section>

            {/* Service Activation */}
            <section className="sm-activation">
                <h2>Preparation By Consultant Services</h2>
                <div className="sm-activation-grid">
                    <div className="sm-activation-image">
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/strategy-consulting-440x440pxl-v2.jpg" alt="Activation" />
                    </div>
                    <div className="sm-activation-info">
                        <h4>Preparation By Consultant Round 1
                        </h4>
                        <p>
                            This is basically what a career coach or counselor does. He or she helps you match your knowledge to a role. A simple career quiz can also help you with the same. The results of the quiz will show you what you can do best with your educational background.
                        </p>
                        <div className="sm-activation-buttons">
                            <button className="sm-btn-primary">Start Service Now! ₹2,50,000</button>
                            <button className="sm-btn-secondary" onClick={() => setShowPaymentPage(true)}>Click Here to Start Service</button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="sm-activation">
                <h2>Preparation By Consultant Services Round 2</h2>
                <div className="sm-activation-grid">
                    <div className="sm-activation-image">
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/unique-interview-questions.jpg" alt="Activation" />
                    </div>
                    <div className="sm-activation-info">
                        <h4>Preparation By Consultant Round 2
                        </h4>
                        <p>
                            This is basically what a career coach or counselor does. He or she helps you match your knowledge to a role. A simple career quiz can also help you with the same. The results of the quiz will show you what you can do best with your educational background.
                        </p>
                        <div className="sm-activation-buttons">
                            <button className="sm-btn-primary">Start Service Now! ₹2,50,000</button>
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

export default ConsultantPrep;