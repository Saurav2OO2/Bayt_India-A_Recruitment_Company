import React, { useRef, useEffect } from "react";
import './BodyComponent.css';
import { FaAndroid, FaAtlas, FaBriefcase, FaBuilding, FaCode, FaDatabase, FaGoodreads, FaGrinAlt, FaGulp, FaInfinity, FaInternetExplorer, FaJava, FaLocationArrow, FaMailchimp, FaNetworkWired, FaOilCan, FaPen, FaPhp, FaSearch, FaThumbsUp, FaUikit, FaWpbeginner } from "react-icons/fa";

const BodyComponent = () => {

    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, []);

    const topRef = useRef(null);    // for top auto-sliding images
    const logoRef = useRef(null);   // for associated companies carousel

    // function for logo arrows (left/right)
    const scrollLogos = (offset) => {
        if (logoRef.current) {
            logoRef.current.scrollBy({ left: offset, behavior: "smooth" });
        }
    };

    // top banner images (auto-slide)
    const topImages = [
        "https://img.freepik.com/premium-vector/hiring-recruitment-poster-design-vector-illustration-open-template-design-job_96807-1213.jpg",
        "https://img.freepik.com/premium-vector/were-hiring-design-template-join-team-our-now-illustration_96807-590.jpg",
        "https://img.freepik.com/premium-vector/hiring-recruitment-join-now-design-banner-poster-we-are-hiring-lettering-with-geometric-shapes_737072-725.jpg",
        "https://static.vecteezy.com/system/resources/previews/024/250/296/non_2x/recruitment-advertising-template-digital-announcement-job-vacancies-layout-recruitment-poster-job-hiring-poster-social-media-banner-flyer-vector.jpg",
        "https://t4.ftcdn.net/jpg/15/84/21/71/360_F_1584217198_TzogabWjznRaI2Ybu1rvChDpVZEd9FnM.jpg"
    ];

    // auto-scroll effect for top banner
    useEffect(() => {
        const el = topRef.current;
        if (!el) return;

        const imageWidth = el.clientWidth; // one viewport (assumes one image fits)
        const totalWidth = el.scrollWidth / 2; // width of one full set

        const interval = setInterval(() => {
            const nextLeft = el.scrollLeft + imageWidth;

            if (nextLeft >= totalWidth) {
                // if we've scrolled through one full set,
                // instantly reset back to the start
                el.scrollTo({ left: 0, behavior: "auto" });
            } else {
                el.scrollBy({ left: imageWidth, behavior: "smooth" });
            }
        }, 3000);

        return () => clearInterval(interval);
    }, []);


    return (
        <div className="body-container">
            <div className="mainImage" ref={topRef} style={{ display: "flex", overflowX: "hidden" }}>
                {/* repeat images many times so it looks infinite */}
                {Array(20) // repeat 20 times
                    .fill(null)
                    .flatMap(() =>
                        topImages.map((src, i) => (
                            <img key={src + i + Math.random()} src={src} alt={`banner-${i}`} />
                        ))
                    )}
            </div>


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

            <div className="why-us">
                <h2><i>Why Theladders Ind?</i></h2>
            </div>

            {/* Card Componet */}
            <div className="main_card_class">
                <div className="lund">
                    <div className="card-icon"><FaBriefcase /></div>
                    <h3 className="card-title">Free Job Posting</h3>
                    <p className="card-text">Post an unlimited number of your open vacancies absolutely for free.</p>
                </div>

                <div className="lund">
                    <div className="card-icon"><FaInfinity /></div>
                    <h3 className="card-title">Talent Marketplace</h3>
                    <p className="card-text">Post Jobs and review applications, or browse and order available service</p>
                </div>

                <div className="lund">
                    <div className="card-icon"><FaSearch /></div>
                    <h3 className="card-title">All Types of Jobs</h3>
                    <p className="card-text">From full-time and part-time jobs, to contract, freelance, and volunteering.</p>
                </div>

                <div className="lund">
                    <div className="card-icon"><FaThumbsUp /></div>
                    <h3 className="card-title">Smart Matching</h3>
                    <p className="card-text">Receive recommendations about the best candidates for your jobs.</p>
                </div>

                <div className="lund">
                    <div className="card-icon"><FaNetworkWired /></div>
                    <h3 className="card-title">Power of Networking</h3>
                    <p className="card-text">Expand your network to find more candidates or jobs through introductions.</p>
                </div>

                <div className="lund">
                    <div className="card-icon"><FaAndroid /></div>
                    <h3 className="card-title">Creative Showcase</h3>
                    <p className="card-text">Browse portfolio to find the best talent, ideas and professional feedback.</p>
                </div>

                <div className="lund">
                    <div className="card-icon"><FaAtlas /></div>
                    <h3 className="card-title">Find Your Dream Job</h3>
                    <p className="card-text">Get job taht suits your profile and your requirement.</p>
                </div>

                <div className="lund">
                    <div className="card-icon"><FaLocationArrow /></div>
                    <h3 className="card-title">All Locations</h3>
                    <p className="card-text">From remote in any location to specific regions, countries and non-remote jobs.</p>
                </div>
            </div>

            <h2 id="career-builder"><i>Theladders Ind Premium Membership Benefits</i></h2>
            <div className="membership">
                <div className="sub-card">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRw3XRJfiD64eIQe2qZRsAlAWHPCewx5_ALA&s" alt="" />
                    <h4>Strong Online Profile</h4>
                    <p>Extremely strong online footprint to become searcable to recruiteers</p>
                </div>
                <div className="sub-card">
                    <img src="https://static.vecteezy.com/system/resources/previews/007/742/112/non_2x/making-good-first-impression-when-one-person-first-encounters-another-person-and-forms-a-good-mental-image-of-that-person-vector.jpg" alt="" />
                    <h4>Good First Impression</h4>
                    <p>Good first impression, recruiters search your linkedin profile first before even opening your CV</p>
                </div>
                <div className="sub-card">
                    <img src="https://static.vecteezy.com/system/resources/thumbnails/000/174/193/small_2x/Online_Job_Searching.jpg" alt="" />
                    <h4>Job Search</h4>
                    <p>Stronger linkedin profile leads to strong professional network</p>
                </div>
            </div>

            <h2 id="pop-catogory">Popular Categories</h2>

            <div className="category">
                <div className="category-card">
                    <div className="sub-card-icon"><FaPen /></div>
                    <h3 className="card-title">Finance & Account</h3>
                    <p className="card-text">200+ Openings</p>
                </div>
                <div className="category-card">
                    <div className="sub-card-icon"><FaBuilding /></div>
                    <h3 className="card-title">Banking & Finance</h3>
                    <p className="card-text">549+ Openings</p>
                </div>
                <div className="category-card">
                    <div className="sub-card-icon"><FaOilCan /></div>
                    <h3 className="card-title">Oil & Gas</h3>
                    <p className="card-text">981+ openings</p>
                </div>
                <div className="category-card">
                    <div className="sub-card-icon"><FaJava /></div>
                    <h3 className="card-title">Java Developer </h3>
                    <p className="card-text">1731+ openings </p>
                </div>
                <div className="category-card">
                    <div className="sub-card-icon"><FaPhp /></div>
                    <h3 className="card-title">.php Developer</h3>
                    <p className="card-text">1983+ openings</p>
                </div>
                <div className="category-card">
                    <div className="sub-card-icon"><FaGrinAlt /></div>
                    <h3 className="card-title">Contract Job Gulf </h3>
                    <p className="card-text">9213+ openings </p>
                </div>
                <div className="category-card">
                    <div className="sub-card-icon"><FaCode /></div>
                    <h3 className="card-title">App Developer </h3>
                    <p className="card-text">917+ openings </p>
                </div>
                <div className="category-card">
                    <div className="sub-card-icon"><FaUikit /></div>
                    <h3 className="card-title">UI/UX Designer</h3>
                    <p className="card-text">872+ openings</p>
                </div>
            </div>

            <div class="hero-section-body">
                <div class="hero-image-body">
                </div>

                <div class="hero-content-body">
                    <h2>Your Future Starts Here</h2>
                    <ul>
                        <li>Get noticed by over 25,000+ verified recruiters searching for top talent.</li>
                        <li>Look your best with Career Builder Ind Resume and apply to jobs in just two clicks.</li>
                        <li>Find your match from over 250,000+ screened jobs.</li>
                    </ul>
                    {/* <button class="cta-btn">Get Started</button> */}
                </div>
            </div>

            <h2 id="benefit-creer-builder">Benefit from Theladders Ind</h2>

            <div className="job-seeker">
                <div className="employee-card">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/133-1337263_job-seeker-icon-hd-png-download-600x600.png" alt="" />
                    <ul>
                        <li>Find jobs from full-time to freelance</li>
                        <li>Expand your professional network</li>
                        <li>Showcase your creativity and skills</li>
                        <li>Chat with employers</li>
                    </ul>
                </div>
                <div className="employee-card">
                    <img src="https://careerbuilderind.com/wp-content/uploads/2023/05/2083417-300x300.png" alt="" />
                    <ul>
                        <li>Post unlimited jobs for free</li>
                        <li>Find professionals across all skills</li>
                        <li>Browse services and portfolios</li>
                        <li>Get matched with best candidates</li>
                    </ul>
                </div>
            </div>

            <div className="job-list">
                <h2>Popular Job Lists</h2>
                <h4>Some Top Listed Jobs</h4>

                <div className="job-list-card">
                    <div className="job-list-item">
                        <img src="https://res.cloudinary.com/highereducation/images/f_auto,q_auto/v1664379009/OnlineMBA.com/sales-manager-making-deal_113961c361/sales-manager-making-deal_113961c361.jpg?_i=AA" alt="Sales Head" />
                        <div className="job-info">
                            <h3 className="job-title">Sales Head</h3>
                            <p>Full-Time</p>
                        </div>
                    </div>

                    <div className="job-list-item">
                        <img src="https://media.graphassets.com/ODtKUSZiSJmRTLBzVKoR" alt="Finance Manager" />
                        <div className="job-info">
                            <h3 className="job-title">Finance Manager</h3>
                            <p>Full-Time</p>
                        </div>
                    </div>

                    <div className="job-list-item">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDlzVeMwXge7bzXAR3Z80dJk_UqhhF35PAEA&s" alt="HR Manager" />
                        <div className="job-info">
                            <h3 className="job-title">HR Manager</h3>
                            <p>Full-Time</p>
                        </div>
                    </div>

                    <div className="job-list-item">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMOTNw6grEphAoO2gO6lVj96JRRpzQTtdeIw&s" alt="Sr. UI/UX Engineer" />
                        <div className="job-info">
                            <h3 className="job-title">Sr. UI/UX Engineer</h3>
                            <p>Full-Time</p>
                        </div>
                    </div>

                    <div className="job-list-item">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8VypRNplTqBzce1OWBCYLGMdLWkP0kQSTCA&s" alt="Creative Designer" />
                        <div className="job-info">
                            <h3 className="job-title">Creative Designer</h3>
                            <p>Full-Time</p>
                        </div>
                    </div>

                    <div className="job-list-item">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHciVx0ROSVchh6b4sVW68GiLH7Idn_syOTA&s" alt="Digital Media Marketing" />
                        <div className="job-info">
                            <h3 className="job-title">Digital Media Marketing</h3>
                            <p>Full-Time</p>
                        </div>
                    </div>
                </div>

                <div className="download-container" id="chut">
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

            <div className="associated-comp">
                <h2>Our Associated Companies</h2>
                <h4>Employers are hiring from our platform globally</h4>

                <div className="carousel-wrapper">
                    <button className="carousel-btn left" onClick={() => scrollLogos(-200)}>‹</button>
                    <div className="comp-logos" ref={logoRef}>
                        <img src="https://1000logos.net/wp-content/uploads/2021/04/Accenture-logo-768x432.png" alt="Accenture" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2017/04/Oracle-Logo-1-768x432.png" alt="Oracle" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2024/05/Tata-Consultancy-Services-Logo-768x432.png" alt="TCS" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2021/05/Wipro-logo-768x432.png" alt="Wipro" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2021/08/Capgemini-Logo-768x483.png" alt="Capgemini" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2020/08/Infosys-Logo-640x400.png" alt="Infosys" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2023/03/HCL-logo-768x432.png" alt="HCL" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2020/04/Mahindra-Logo-768x432.png" alt="Tech Mahindra" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2024/03/Deloitte-Logo-768x432.png" alt="LTI" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2024/03/EY-Ernst-Young-Logo-768x432.png" alt="EY" width={100} />
                        <img src="https://1000logos.net/wp-content/uploads/2024/03/KPMG-Logo-768x433.png" alt="KPMG" width={100} />
                    </div>
                    <button className="carousel-btn right" onClick={() => scrollLogos(200)}>›</button>
                </div>
            </div>

            <div className="Clients">
                <h2>Our Premium Clients</h2>
                <h4>Just have a look what our premium clients say about us.</h4>

                <div className="client-cards">
                    {/* Card 1 */}
                    <div className="client-card">
                        <p>
                            Theladders Ind is Tough to Beat! I have used Theladders Ind for
                            many years as an employer looking to hire and also as someone looking
                            for a new job. It definitely made it easier for us to approach the
                            hiring process with a sense of confidence.
                        </p>
                        <div className="client-desc">
                            <div className="client-pic">
                                <img
                                    src="https://randomuser.me/api/portraits/women/65.jpg"
                                    alt="Maria Doe"
                                />
                            </div>
                            <div className="client-info">
                                <h3>Maria Doe</h3>
                                <h4>Recruiter</h4>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="client-card">
                        <p>
                            I have been recruiting for the past 5 years and almost all the time if
                            there is one job portal that I go to it is Theladders Ind. It is the
                            best job portal that a recruiter would require when they hire for any
                            needs within the business zone.
                        </p>
                        <div className="client-desc">
                            <div className="client-pic">
                                <img
                                    src="https://randomuser.me/api/portraits/men/32.jpg"
                                    alt="John Doe"
                                />
                            </div>
                            <div className="client-info">
                                <h3>John Doe</h3>
                                <h4>Designer</h4>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="client-card">
                        <p>
                            Since I work for a company that hires resources in the United States, I
                            mostly depend upon Theladders Ind for all my technical hiring needs.
                            It has many unique features and has established better standards compared
                            to rival job boards.
                        </p>
                        <div className="client-desc">
                            <div className="client-pic">
                                <img
                                    src="https://randomuser.me/api/portraits/women/44.jpg"
                                    alt="Rashmi Jain"
                                />
                            </div>
                            <div className="client-info">
                                <h3>Cloe Winslet</h3>
                                <h4>HR Manager</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default BodyComponent;
