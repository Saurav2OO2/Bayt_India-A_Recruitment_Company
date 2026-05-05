import React, { useEffect, useState } from "react";
import "./Contactus.css"


const Contactus = () => {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await fetch("https://defaultff36d087cdf0404f8ab6eace47cd06.b2.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/38725b2d3bd84c3e87d16ac346af474a/triggers/manual/paths/invoke/?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=LiaLdbnEC8yDSVprf3EPjIJpFLfgLO4H23iwcxmgCqU", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            alert("✅ Message sent successfully!");
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            alert("❌ Failed to send message. Try again.");
            console.error(error);
        }
    };

    return (
        <div className="contactus">
            <section className="hero_2">
                <div className="hero-content">
                    <h1>Contact Us!</h1>
                    <p style={{ color: 'white' }}>
                        Feel Free to reach us!
                    </p>
                </div>
            </section>

            <div className="contact-container">
                <h2>Contact Us</h2>
                <p className="contact-subtext">We'd love to hear from you!</p>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Your Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Your Message</label>
                        <textarea
                            name="message"
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="btn-submit">Send Message</button>
                </form>
            </div>

            {/* Contact Info Cards */}
            <div className="contact-info-cards">
                <div className="info-card">
                    <h3>Questions? Issues?</h3>
                    <p>Contact Product Support anytime by emailing:</p>
                    <a href="mailto:service@theladdersind.com">Service@theladdersind.com</a>
                    <p>+91 7742636173</p>
                </div>

                <div className="info-card">
                    <h3>Service Related Complaints</h3>
                    <p>Contact Grievances Support anytime by emailing:</p>
                    <a href="mailto:support@theladdersind.com">Support@theladdersind.com</a>
                    <p>+91 7742636173</p>
                </div>

                <div className="info-card">
                    <h3>Want to Meet Us?</h3>
                    <p><strong>Bengaluru Office:</strong></p>
                    <p>Ground Floor, 36, Infantry Rd, Tasker Town, Shivaji Nagar, Bengaluru, Karnataka 560001</p>
                    <p><strong>Dubai Office:</strong></p>
                    <p>2204, Exchange Tower - Business Bay - Dubai - United Arab Emirates</p>
                    <p><strong>Working Hours:</strong> 9:30 AM – 6:00 PM (Mon-Fri)</p>
                </div>
            </div>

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

export default Contactus;