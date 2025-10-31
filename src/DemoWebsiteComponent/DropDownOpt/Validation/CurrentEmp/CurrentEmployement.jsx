import React, { useEffect, useState } from "react";
import "./CurrentEmployement.css";
import { FaUserGraduate, FaShieldAlt, FaClipboardCheck, FaUniversity, FaRegFileAlt, FaSortNumericDownAlt } from "react-icons/fa";
import PaymentPage from "../../../../Payment/PaymentPage";

const CurrentEmployement = () => {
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
            <section className="hero-edu-ce">
                <div className="hero-content" style={{ color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.6)', padding: '20px', borderRadius: '10px' }}>
                    <h1>
                        Current <span>Employement</span>
                    </h1>
                    <p style={{ color: 'white' }}>Education Verification and  authentication is a simple way to check the honesty and suitability of prospective employees</p>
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
                    <h2>What Is Current Employment Verification?</h2>
                    <h4>
                        Best for highlighting your career

                        During the job application process, the employer will likely conduct an employment history verification. The employer will confirm that the career information included on your resume or job application and list of references is accurate.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/8d6fc-e4d3d27d-0fdb-4813-b200-8790cbaaa9ca-1024x615.jpg"
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>Why Do Employers Need To Verify Current Employement?</h2>
                    <h4>
                        The company may perform the employment history verification prior to offering you a job or after you have accepted a job offer. If it is afterward, the offer will be contingent on your employment history matching the information you have provided to the employer.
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
                    <h2>What Is Included In Current Employment Check?</h2>
                    <h4>
                        The employer or the company they hire to verify employment will confirm information such as the places of your previous employment, the dates of employment, your job titles, salary earned at each job, and reasons for leaving.

                        Increasingly, however, employers are barred from requesting information about past salaries or wages, until after a job offer is made (the stipulations vary from state to state).                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://careerbuilderind.com/wp-content/uploads/2023/05/63d7b6b2b5ac29768d6309db_World-of-Education-Verification.png"
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>What Is Employment Verification? What You Need To Know</h2>
                    <h4>
                        Employment verification can be a challenging and time-consuming part of the hiring process for human resources teams–especially during busy hiring times or when interviewing candidates with an extensive work history. Keep reading to get a closer look at how employment verification works, including important information about the employment verification background check process, turnaround times, and legal compliance at the federal, state, and local level.                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://media.istockphoto.com/id/1177844431/photo/scandinavian-style-modern-home-office-interior.jpg?s=612x612&w=0&k=20&c=LU3Qp7kxDbi4xkH6eM9LegzJoSFa6rK4y26jsl1grHM="
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>What Is Employment Verification?</h2>
                    <h4>
                        Employment verification can help employers confirm information provided on a candidate or volunteer’s resume related to their job history, which may include past employers, job titles, and employment dates. Confirming employment history can help provide insight into a candidate’s skills and experience in relation to the role and mitigate risk of false credentials.

                        An employment verification background check is often conducted as part of a comprehensive pre-employment background check that may also include criminal record search, education verification, driving record (MVR) check, credit history, and more.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://media.istockphoto.com/id/1201224615/video/business-people-working-in-a-busy-open-plan-office.avif?s=640x640&k=20&c=on8B7V15w7MV1vskvuncNBh9e51BfzK3P5c0sI-681E="
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>Employment Verification vs. Reference Checks</h2>
                    <h4>
                        Employment verification differs from reference checks. When conducting a professional reference check, a hiring manager may seek to learn additional information about the candidate from a previous employer, such as:
                    </h4>
                    <br />
                    <ul>
                        <li>Terms on which the person’s employment ended
                        </li>
                        <li>Whether the past employer would consider re-hiring the person
                        </li>
                        <li>If the employee has job skills required for the open position
                        </li>
                        <li>Whether the individual showed work improvement in their job, earned promotions, or made other advancements during their tenure
                        </li>
                    </ul>
                </div>
                <div className="process-image">
                    <img
                        src="https://media.istockphoto.com/id/2161533938/photo/empty-financial-department-office-used-for-budgeting-and-forecasting.jpg?s=612x612&w=0&k=20&c=OLxnGbT5dMDbyS1yG2JzZy-fTla8AoaUuXDOr-2vHfA="
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>How To Verify Employment History ?</h2>
                    <h4>
                        Verifying a candidate’s employment history typically involves contacting each workplace provided by the candidate to confirm their employment, job titles, and work tenure. Although employers can perform employment verifications on their own, the time and effort required for placing numerous calls and the need to be available for callbacks can make the process a burden on valuable resources and budget.

                        Employers can also perform employment checks by using The Work Number®, a fee-based service from Equifax. While The Work Number® can provide information from more than 1.2 million employer contributors, the service may only be available to employers that have completed an in-depth verification process.

                        Many employers choose to partner with a qualified background check provider, like us, to conduct screenings including employment verification. Partnering with a consumer reporting agency (CRA) not only speeds the process and is often highly cost-effective, it can help you maintain compliance with applicable federal, state, and local laws.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://media.istockphoto.com/id/1415285752/photo/small-office-space-front-view.jpg?s=612x612&w=0&k=20&c=C0mjBsjXgIubBE9pmak3swSVFN6v1eJiDoPORN3AjMc="
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>How Does Employment Verification Work?</h2>
                    <h4>
                        When working with us, you can include up to five employment verifications in a single background report. The process typically involves verifying the past employer’s phone number for accuracy through independent research to avoid potentially false information provided by the candidate; calling the employer up to five times over five business days; and confirming the candidate’s employment dates and job title(s).

                        Employers that use a professional background check provider to conduct employment verifications are legally required to follow certain steps under the Fair Credit Reporting Act (FRCA). Regulations set forth by the FCRA include:
                    </h4>
                    <br />
                    <ul>
                        <li>Disclosing your intent to conduct a background check to the candidate
                        </li>
                        <li>
                            Receiving written permission from the candidate prior to conducting any screenings
                        </li>
                        <li>
                            Following the adverse action process should the results of the background check impact your decision to hire a candidate
                        </li>
                    </ul>
                </div>
                <div className="process-image">
                    <img
                        src="https://media.istockphoto.com/id/682143876/photo/small-business-working-at-the-office.jpg?s=612x612&w=0&k=20&c=eEoIjMXuWI80FPc7269Brbvh7uI3VY6esHygXp7prW0="
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>How Long Does Employment Verification Take?</h2>
                    <h4>
                        Turnaround times for employment verification may vary depending on who is conducting the employment verification background check, how many past jobs need to be verified, and how many candidates need to be screened.

                        When an employer is working with a trusted background screener, like us, the process tends to be much faster and can sometimes be completed in a day, or within a few days. Partnering with a CRA can help hiring managers save time and valuable resources – especially if your organization is hiring many employees at once or you have multiple candidates to screen for a role.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://media.istockphoto.com/id/2191967524/video/middle-eastern-work-colleagues-in-business-meeting.avif?s=640x640&k=20&c=gzW4j8pTeASdC6kvNzDX71nHsLFaFygkCEgzXVs21Gc="
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>What Information Can Be Released For Employment Verification?</h2>
                    <h4>
                        A typical employment history report typically confirms that the applicant worked for an employer, their job title, and dates of employment.

                        While federal laws do not limit what past employers can or cannot reveal about former employees, many states have laws restricting the information employers can share, and to whom they can disclose it.

                        In addition, a growing number of states prohibit employers from asking about a prospective employee’s salary history. If an employer is unfamiliar with those laws, its employment verification efforts could inadvertently violate legal regulations.

                        And while not necessarily required by law, many employers make it their policy to restrict the type of information they will disclose. Working with a CRA like we can help employers remain compliant with federal, state, and local screening laws during the employment verification process.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://media.istockphoto.com/id/1173450465/photo/young-creative-people-in-modern-office-group-of-young-business-people-hipster-team-are.jpg?s=612x612&w=0&k=20&c=jkXWu2rRklDTuMY20IJSmbeWJGrGEe-8TbOCwUr_qH8="
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>Employment Verification Background Check Laws</h2>
                    <h4>
                        At the federal level, there are no laws that limit what past employers can or cannot reveal about former employees. However, employers still must comply with other federal background check regulations, such as the FCRA and those enforced by the Equal Employment Opportunity Commission (EEOC).

                        Employers using a CRA for employment verification services must also be sure to also follow FCRA regulations. These include notifying the candidate of the employment verification beforehand and getting their consent in writing. If the employer decides not to hire a candidate based on information that was discovered during a background check, including an employment verification, they must also follow the adverse action process.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://media.istockphoto.com/id/520543612/photo/architects-at-work.jpg?s=612x612&w=0&k=20&c=DaaUCBfy3o2GIUXHkAN1ZiP09zXvoyGGVMw3HPcfih8="
                    />
                </div>
            </section>

            <section className="verification-process">
                <div className="process-text">
                    <h2>Get Employment Verifications With us
                    </h2>
                    <h4>
                        We makes it easy to conduct employment verifications on one or many candidates. Employment verification is included with our Premium package, but can also be purchased as an add-on. Employers can easily view the status of the check, which information was verified, and what information was used to verify the candidate’s employment. You can also compare the information the candidate provided on their application or resume with the verification results.
                    </h4>
                </div>
                <div className="process-image">
                    <img
                        src="https://media.istockphoto.com/id/2192037684/photo/business-partners-working-together-on-laptop-in-modern-cafe-man-talking-on-phone.jpg?s=612x612&w=0&k=20&c=JSt-n4MH0pmg0I4zt0vOt9V3ziDPUZjY4PK5eURnCx0="
                    />
                </div>
            </section>

            {/* Service Activation */}
            <section className="service-activation">
                <h2>Premium Education Verification Services</h2>
                <div className="activation-container">
                    <div className="activation-image">
                        <img
                            src="https://media.istockphoto.com/id/1249978127/photo/woman-working-with-stats.jpg?s=612x612&w=0&k=20&c=gL0LgTBt1f6pWg8gx6Wc-O_qYVviOJjiV5-JfU1C_B8="
                            alt="Service Activation"
                        />
                    </div>
                    <div className="activation-info">

                        <p>Get your current employment verified by our experts. Its safe and super easy.
                            Our friction-free process offers your candidates a seamless screening experience from form submission to status tracking and process completion.</p>

                        <ol>
                            <li>100% Safe and Secured
                            </li>
                            <li>Instant profile replacement
                            </li>
                            <li>Great for your upcoming career</li>
                            <li>Easily accepted worldwide by companies</li>
                        </ol>

                        <div className="activation-buttons">
                            <button className="btn-primary">Buy Verification ₹58,983</button>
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

export default CurrentEmployement;