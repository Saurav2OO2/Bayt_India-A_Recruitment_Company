import React, { useEffect, useState } from "react";
import "./SocialMedia.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const SocialMediaNew = () => {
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
            <section className="sm-hero">
                <div className="sm-hero-content">
                    <h1>Social Media Profiling</h1>
                    <p>Comprehensive social media profiling by our experts</p>
                </div>
            </section>

            {/* Features */}
            <section className="sm-features">
                <h2>Key Benefits</h2>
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
                    <h2>What is Social Media Background Screening?
                    </h2>
                    <p>
                        Social media background screening is becoming a key social media recruiting tool. HR teams and employers are using social networks to hire candidates and to conduct background screening to confirm a candidate’s qualifications for a job. Using social media background screening to support the recruitment process can provide valuable opportunities for both the candidate and the employer. One of the emerging trends in background screening and one that employers are still not comfortable with is social media background screening.
                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/Social-media.png" alt="Social Media Check" />
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Social Media Screening Services from us
                    </h2>
                    <p>
                        We using online profiles can be very revealing with both positive and negative content being shared in what is a very public domain. The content on social media profiles can share a lot of deflects information, but it can also give a unique insight into a job applicant. Some information can be used to a hiring decision, while others cannot. Employers must remain compliant and take great care when revealing to information about a candidate’s private life.

                        With  social media background screening becoming more common in the hiring process, it is very important that employers develop a clear policy towards the use of online networks for recruitment purposes. Info Quest usually takes the form of numerous accounts on platforms like Facebook, Twitter, Tumbler, Instagram, and others. These accounts are a store of information on an applicant’s beliefs, attitudes, and behaviors. You can learn a lot about an applicant by checking out their social media profiles in social media
                    </p>
                </div>
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/h91.jpg" alt="Employer Verification" />
                </div>
            </section>

            <section className="sm-why-choose">
                <h2>What Is Included In Social Media Profiling?
                </h2>
                <h3><u>Key Takeaways</u></h3>
                <div className="sm-why-grid">
                    <div className="sm-why-card">When you’re applying for jobs or unemployment benefits, you’ll need an accurate list of your employment history.
                    </div>
                    <div className="sm-why-card">You can recreate your work history for free using federal and state government resources.
                    </div>
                    <div className="sm-why-card">You don’t need to include all the jobs you’ve held on applications or your resume, but you should have information available if a prospective employer requests it.
                    </div>
                    <div className="sm-why-card">An easy way to keep track of your work history is to keep your resume and LinkedIn profile current.
                    </div>
                </div>
            </section>

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Importance of a Social Media Profiling Services</h2>
                    <ul>
                        <li>Social Media Background Screening Services is useful to learn more about a Candidate. The primary use of social media background screening is to find out more about a potential new hire.
                        </li>
                        <li>It’s easy for a candidate to act a certain way while speaking with characteristics from your company. However, a candidate’s social media profile often provides a much deeper awareness into how a candidate truly behaves.
                        </li>
                        <li>
                            It’s also important for companies to utilize social media screening methods that aren’t expensive. Standard background screening is a time consuming and costly process.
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

            <section className="sm-section sm-alt">
                <div className="sm-section-text">
                    <h2>Why Social Media Profiler through us ?
                    </h2>

                    <h4><i><b>Why then wouldn’t an employer or recruiter not try to reach them over social platforms? There simply is no reason. There’s however more reasons as to why organizations embrace social media in recruiting and here they are:</b></i></h4>
                    <br />
                    <ul>
                        <li>The ability to reach passive candidates (who are most probably employed in great firm and are not actively seeking a job) is the top reason employers use social recruiting.
                        </li>
                        <li>Sifting through to the ideal candidates by targeting skills, levels of expertise, or companies they have worked for, etc are effortless.
                        </li>
                        <li>
                            It’s just a lot easier to talk to candidates over any of the networking platforms because they are active and they actually respond. They hang out there to engage.
                        </li>
                        <li>
                            Given the amount of spend in relation to the size of the talent pool you can reach, social platforms help cut down your hiring costs or cost per hire.
                        </li>
                        <li>
                            Your talent search can transcend geographical boundaries with social recruiting. Meaning, no more limits, just amazing candidates from anywhere in the world.
                        </li>
                        <li>
                            Your candidates can look you up on social media. Which means, they learn who you are, what you do and what it’s like to work with you in minutes. Just. Like. That.
                        </li>
                        <li>
                            Employers who believe in the power of diversity use social recruiting to find applicants from underrepresented groups such as veterans, women, specially challenged, etc.
                        </li>
                        <li>
                            Over a period of time, consistent engagement on social media doesn’t just bring you candidates and employees but an online community that trusts and loves your company.
                        </li>
                        <li>
                            Social media enables you to Involve employees in hiring efforts by enabling them to vouch for you by sharing and recommending open jobs to friends, family or professional contacts.
                        </li>
                        <li>
                            The nature of social media breaks the ice a little bit, making it effortless for recruiters or employers  to intuitively connect and engage with their potential candidates.
                        </li>
                        <li>
                            It’s easy to spread the word among followers and attract referrals by asking them to share news or posts about job openings.
                        </li>
                    </ul>
                </div>
            </section>

            {/* Service Activation */}
            <section className="sm-activation">
                <h2>Premium Social Media Verification Services</h2>
                <div className="sm-activation-grid">
                    <div className="sm-activation-image">
                        <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/g1.jpg" alt="Activation" />
                    </div>
                    <div className="sm-activation-info">
                        <p>Start your Social Media Profiling and gain trust of your employers. Any company wants to hire a trustworthy and reliable employee and this can only be done after connect your profile with HR and Top management of company via linkedin connection.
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
                            <button className="sm-btn-primary">Activate My Service Now! ₹58,998</button>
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

export default SocialMediaNew;
