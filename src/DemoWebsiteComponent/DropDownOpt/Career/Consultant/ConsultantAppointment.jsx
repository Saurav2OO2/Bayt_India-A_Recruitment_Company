import React, { useEffect, useState } from "react";
import "./ConsultantAppointment.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const ConsultantAppointment = () => {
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
            <section className="dj-hero">
                <div className="sm-hero-content">
                    <h1>Consultant Appointment</h1>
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

            <section className="sm-why-choose">
                <h2>What is the job of a consultant?</h2>
                <h4>
                    Essentially, they are hired to share their expertise and knowledge to help businesses reach goals and solve problems. Sometimes, companies bring on consultants to perform day-to-day work and augment or supplement staff, without the overhead costs associated with a full-time employee.
                </h4>
                <br />
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/Image-consulting-1024x555.jpg" alt="Social Media Check" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>How to Job Consultant on Profile?</h2>
                    <p>
                        What are you waiting for?  Register immediately  not merely for a job but for a career, a career that will shape your growth prospects and see your meteoric rise in the industry.  Anyone can provide you a job but if you are serious about growing your career then you need to look to the professional  job consultants in India and work with them for a bright future.
                    </p>
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>How consultants help in finding the job?</h2>
                    <p>
                        According to the survey, the need for manpower is greatest in IT and software sectors. India happens to the prime hub for services and manpower who are instilled with the required intelligence and skills. While there are many consulting firms, which help people to find a lucrative job. There is also an increase in recruitment firms who concentrate on a particular niche such as IT job consultants in Gurgaon. Year after year there are millions of candidates who pass out their graduation in IT sector, getting into the hunt of finding a reliable job in the IT and software sector. The job demand in IT sector is vast, opening greater scope for people to explore their skills.  job consultants in Gurgaon concentrate on the niche sector of IT, hiring clients who are in look out for graduates, fresher and experienced candidates for their profile.
                    </p>
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>How to connect to Consultants?</h2>
                    <p>
                        With the recent revolution created by the advent of the internet, it is no more a difficult or tiresome process to connect to the consultants as it was in yesteryears. Through the various applications available on smartphones as well as online job portals, candidates can connect to these job consultants in Gurgaon within few clicks. The process to connect to them is not as complex as it used to be once in a while. Unlike olden days, when individuals had to run from pillar to post knocking doors of many companies asking them regarding job availability and for the companies to post recruits on classifieds, the onset of consulting firms has made the process more feasible and less complex.
                    </p>
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Medium to the right Destination</h2>
                    <p>
                        Out of the many registered candidates who have applied for various IT and Software related jobs, agents working for various IT consultants in Gurgaon categorize each one based on their demand, expectation, calculating their qualification and past experience. Later on, matching them with the required criteria set by the clients, the HR consultants contact the potential candidates briefing them regarding the job and after their consent furthering the process of interview and placement.


                        Consultant firms and recruitment HR agencies have bridged the gap between the business and manpower, making the reach as well as networking a plausible aspect of placement.

                        Recent statistics have proven a splurge in the count of unemployed youth who are qualified yet are unable to find a job suiting their caliber. This has led to many ending up in jobs which is out of their league of qualification, creating an increase in the trait of career exploitation across the country.

                        Looking into the matter deeply, the reason for unemployment of qualified IT professionals happens to be a spurt in the population explosion, increase in IT graduates passing every year in comparison to the number of jobs available. Various firms and consultancy in Gurgaon have proven to a savior for people who are in look out for lucrative career opportunities.
                    </p>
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

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Other Areas of Responsibilities</h2>
                    <p>
                        Recruitment firms dealing with sectors like  carry on the required information check about the company placed in the country. This leaves no room for any misunderstanding or fraud to take place. Candidates thus find recruitment through consultant firms a more authentic and reliable one shedding away the chance of being laundered of fraud.

                        Finding the listed candidates from various online job portals, the agents work in liaison with their clients consisting of various reputed companies in their database. Later on, matching the required criteria, the consultants contact the eligible candidates carry on rounds of interviews consisting of group discussion, Face-to-Face round with the HR, training, and discussions, briefing in order to make sure the candidates are perfectly suited for the post.

                        Thus, the onset of various HR firms and IT consultants in our country has proven to be a blessing and good harbinger who have reduced the load off businesses in finding the right manpower for their organizations and for the employees in finding the best-suited job by being a liaison between both.
                    </p>
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Consultant Makes Strong Profile</h2>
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
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/strategy-consulting-440x440pxl-v2.jpg" alt="Social Media Check" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Research About the Company</h2>
                    <p>
                        Your recruiter always researches about you, so why not your research about the company. Before going for an interview, you should be completely confident about what the company does and what your role would be. Create a link between the company’s requirements and how you fit in that role. Instead of telling them what you have in it, tell them what they will have if they hire you. All of this can only happen when you thoroughly research the company and its workings.

                        Thus, we hope that these tips were helpful and you find your dream job found. We wish you good luck with your dream job! Have any doubts regarding your career? Connect with our experts now to get mentored by the best in the field. Sign up for a free session with us now!
                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/employment.jpg" alt="Social Media Check" />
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

            {/* Service Activation */}
            <section className="sm-activation">
                <h2>Appoint Consultant on Profile Now!
                    (Must Do for INTERNATIONAL Profiles)
                    (For 100% Increase in selection)</h2>
                <div className="sm-activation-grid">
                    <div className="sm-activation-image">
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/unique-interview-questions.jpg" alt="Activation" />
                    </div>
                    <div className="sm-activation-info">
                        <h4>Appoint Consultant Now!</h4>
                        <p>
                            Staying focused and motivated are key ingredients in the recipe for success. Any career quiz worth its salt will help you narrow down to jobs you would be truly motivated to work in. Jobs that you are almost 100% sure you won’t end up hating
                        </p>
                        <div className="sm-activation-buttons">
                            <button className="sm-btn-primary">Appoint My Consultant Now! ₹67,898 </button>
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

export default ConsultantAppointment;