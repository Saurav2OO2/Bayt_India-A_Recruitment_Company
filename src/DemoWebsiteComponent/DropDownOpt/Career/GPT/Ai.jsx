import React, { useEffect, useState } from "react";
import "./Ai.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const Ai = () => {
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
            <section className="ai-hero">
                <div className="sm-hero-content">
                    <h1>AI Powered</h1>
                </div>
            </section>

            {/* Features */}
            <section className="sm-features">
                <h2>Chat GPT and AI Management</h2>
                <div className="sm-feature-grid">
                    <div className="sm-feature-card">
                        <FaShieldAlt size={40} />
                        <h4>Step 1</h4>
                        <p>Sign Up with us</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUniversity size={40} />
                        <h4>Step 2</h4>
                        <p>Profile Review</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaClipboardCheck size={40} />
                        <h4>Step 3</h4>
                        <p>Activate Service</p>
                    </div>
                    <div className="sm-feature-card">
                        <FaUserGraduate size={40} />
                        <h4>Step 4</h4>
                        <p>Get Srelected</p>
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
                    <h2>What is Chat GPT and AI Management?
                    </h2>
                    <p>
                        Chat GPT, or Generative Pre-trained Transformer, is <b>a language model developed by OpenAI</b>. It uses machine learning algorithms to generate human responses to natural language input. Chat GPT is trained on a large dataset, allowing it to understand and respond to a wide range of topics.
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
                <div className="sm-section-image">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2025/02/mathias-avocats-chat-gpt-VO-1-scaled-1-1200x1200.jpeg" alt="Employer Verification" />
                </div>
            </section>

            <section className="sm-why-choose">
                <h2>The Chat GPT phenomenon</h2>
                <h3><u>Key Takeaways</u></h3>
                <div className="sm-why-grid">
                    <p>Chat GPT, or Generative Pre-trained Transformer, is a language model developed by OpenAI. It uses machine learning algorithms to generate human responses to natural language input. Chat GPT is trained on a large dataset, allowing it to understand and respond to a wide range of topics.

                        According to Similarweb, chat.openai.com had over 1.6 billion. visits in March 2023. That’s a 180% increase from 1 billion in February 2023. And about 7 times more than December 2022’s 266 million visits.

                        The table below shows the number of Chat GPT visitors from November 2022 to March 2023.

                        Chat GPT can be used in businesses to provide a more personalized and efficient customer experience through chatbots and virtual assistants. By leveraging natural language processing capabilities, businesses can build chatbots that can understand and respond to customer queries, provide recommendations and complete transactions. Chat GPT can also be used to generate automated responses to common customer queries, freeing up customer support teams to handle more complex issues.</p>
                </div>
            </section>

            {/* Service Activation */}
            <section className="sm-activation">
                <h2>Activate Chat GPT and AI management Service Now!</h2>
                <div className="sm-activation-grid">
                    <div className="sm-activation-image">
                        <img src="https://careerbuilderind.com/wp-content/uploads/2025/02/1-1024x576.jpg" alt="Activation" />
                    </div>
                    <h3>Activate Now!</h3>
                    <div className="sm-activation-info">
                        <p>
                            Replace your idle and no functional profile with an active one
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
                            <button className="sm-btn-primary">Buy Now! ₹65,998</button>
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

export default Ai;