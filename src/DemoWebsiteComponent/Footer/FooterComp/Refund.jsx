import React, { useEffect } from "react";
import "./Refund.css";

const Refund = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="socialmedia-container">

            {/* Hero */}
            <section className="refund-hero">
                <div className="sm-hero-content">
                    <h1>Refund Policy</h1>
                    <h3>Theladders Ind</h3>
                </div>
            </section>

            <section className="sm-section sm-alt"
            style={{ margin: '100px' }}>
                <div className="sm-section-text">
                    <h2>Refund Statement</h2>
                    <h3>For Employers: </h3>
                    <p>
                        We want you to be satisfied and hence all plans purchased on the Career Builder Ind platform are eligible for refund, provided the request meets the guidelines in our refund policy.
                    </p>
                    <ol>
                        How to request for a refund?
                        <li>
                            Now you can directly raise a support ticket for refund on the dashboard. Click the Contact us button, explain your issue. Our support team will reach out to you within 24 hours to resolve the issue
                        </li>
                        <li>
                            Via Chat support on website (careerbuilderind.com) or application (Career Builder Ind   For Recruiter) during business hours (Mon-Sat: 10am-6pm).
                        </li>
                        <li>
                            Via E-mail: support@Theladders.com
                        </li>
                    </ol>
                    <ol>
                        After you’ve submitted your refund request, you will also be sent an email confirming that your request has been processed.

                        Am i eligible for refund?

                        You are eligible for a refund if:
                        <li>
                            Your Purchase was made within 30 days.
                        </li>
                        <li>
                            You have at least one active job post for 3 days post your purchase
                        </li>
                        <li>
                            Your profile is verified and adheres to the  Career Builder Ind   policies. Read more about it here
                        </li>
                    </ol>
                    <br />
                    <table class="refund-policy-table">
                        <thead>
                            <tr>
                                <th></th>
                                <th>Wallet</th>
                                <th>Corporate</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    If you have purchased the plan directly from our website or mobile app
                                </td>
                                <td>
                                    100% of the plan purchase amount if you are eligible
                                </td>
                                <td>
                                    100% of the plan purchase amount if you are eligible
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    In case you have purchased the plan through our sales team
                                </td>
                                <td>
                                    You will receive the complete amount remaining in your wallet. <br /><br />
                                    Additionally, if you have received calls from irrelevant candidates, or have issues with
                                    candidate quality in the database, our team will verify the cases and the amount deducted
                                    will also be refunded.
                                </td>
                                <td>
                                    The refund will be calculated based on the number of days remaining in your plan validity
                                    and will be processed provided the number of responses received is half of the committed
                                    response for the plan purchased. <br /><br />
                                    For example: if the plan is ₹5000, plan validity is 28 days, the start date is 1st Oct and
                                    end date is 28th Oct and refund is raised on 15th, then refund amount will be given for
                                    remaining 13 days that will be = (5000/28) * 13 = ₹2321.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <br />
                    <div style={{ textAlign: 'left' }}>
                        <p>Frequently Asked Questions</p><br />
                        <p>
                            <b>How many times can I request a refund?</b>
                            <br />
                            You can request a refund only <b>Once per plan.</b>
                        </p>
                        <br />
                        <p>
                            <b>How much time it will take for a refund to be processed?</b>
                            <br />
                            Once the request has been validated by our team, we will process your refund immediately. The amount will be credited to your original payment method within 4-5 business days, depending on your bank and payment method
                        </p>
                    </div>
                    <br />
                    <div style={{ textAlign: 'left' }}>
                        <ol>
                            <p>
                                <b>In what cases</b>Theladders Ind <b>is not liable for any replacements/recovery/liability?</b>
                            </p>
                            <br />
                            <li>
                                Employee Leaving
                            </li>
                            <li>
                                Employee misconduct
                            </li>
                            <li>
                                Employee background verification
                            </li>
                            <li>
                                Employee criminal activities
                            </li>
                        </ol>

                        <br />

                        <p><b>What is</b>Theladders Ind <b>Blacklisting Policy</b></p>
                        <p>Any company which falls under the following categories is considered blacklisted:</p>
                        <br />
                        <ul>
                            <p><b>Consultancies</b></p>
                            <br />
                            <li>Employers who are hiring for other employers.
                            </li>
                            <li>Employers who are charging money.
                            </li>

                            <br />
                            <p><b>Vulgar Jobs</b>
                            </p>
                            <br />
                            <li>Employers posting obscene jobs.
                            </li>
                            <li>
                                Employers posting jobs requiring personal favors.
                            </li>
                            <li>
                                Employers posting jobs involvement in human trafficking.
                            </li>
                            <li>
                                Employers posting any religious, sexual, or politically motivated jobs.
                            </li>

                            <br />
                            <p><b>MLM Jobs</b></p>
                            <br />
                            <li>Employers posting jobs to promote, and sell products.
                            </li>
                            <li>
                                Employers attract candidates to work on pyramid schemes.
                            </li>

                            <br />
                            <p><b>Click Bait Jobs</b></p>
                            <br />
                            <li>Employers falsely mention the job details to attract candidates.
                            </li>
                            <li>
                                Employers spreading misinformation.
                            </li>

                            <br />
                            <p><b>When you purchase a plan from</b>Theladders ind you automatically agree with the statements listed above and the refund policy.</p>
                        </ul>

                        <h2>For Jobseeker ( Premium Service )
                        </h2>
                        <p>
                            If you cancel your registration within 24 hour after you got registered on this website, you will automatically receive a refund equivalent to half of the registration fee. The remainder of your payment will be retained to cover expenses for processing your registration and holding space at our data base.

                            If you reschedule or cancel services purchased by you, not later than 24 hour of purchase of service, a nominal deduction (20%) shall be made and balance amount shall be refunded.

                            If you reschedule or cancel services purchased by you, after 24 hour of purchase of service but not more than 3 days (including the day of purchase of service) deduction (40%) shall be made and balance amount shall be refunded.

                            If you reschedule or cancel services purchased by you, after 3 days of purchase of service (including the day of purchase of service) but not more than 10 days (including the day of purchase of service) deduction (50%) shall be made and balance amount shall be refunded.

                            If you reschedule or cancel services purchased by you, after 10 days (including the day of purchase of service) no refund shall be made until and unless it is proved that you have not been served for what you have made payment.
                        </p>
                        <br />
                        <p><b>In no case, after 30 days of purchase of services, refund shall be made.
                        </b></p>
                        <br />
                        <ul>
                            <li>Refund will be processed directly in your Bank / Credit Card account that was used to make the payment.
                            </li>
                            <li>Cash refunds are not available.
                            </li>
                            <li>Refunds will not be given if you do not follow proper registration procedures and/or fail to present the required identification documents.
                            </li>
                            <li>In case your credit card/debit card/payment account has been accidentally over-charged, please notify our Help and Support Team of the same at the earliest. Refund of the over-charged amount shall be made in your original Account within 15 working days. In the reverse scenario service shall not be activated by us until full payment is made.
                            </li>
                            <li>No interest is paid on a refund of any amount.
                            </li>
                            <li>You should contact Help and Support Team first, regarding any excess or double payment made by them.
                            </li>
                            <li>The refund of any fee is subject to the refund policy prevailing at the time of seeking a refund.
                            </li>
                            <li>Reserve the right to modify and amend refund policies at any time by uploading the same in the website.
                            </li>
                            <li>All disputes shall first be. Settled amicably and you agree that, you shall place your complaint to our Help and Support Team at griviances@careerbuilderind.com
                            </li>
                        </ul>

                        <br />

                        <p><b>When you purchase the plan from</b> <i>Theladders Ind</i> you automatically agree with the </p>
                        <p>All disputes that cannot be settled amicably are subject to the legal jurisdiction of District Court Gurgaon, Haryana (India).</p>
                    </div>
                </div>
            </section >

            {/* Stats Banner */}
            < section className="sm-stats" >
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
            </section >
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

export default Refund;