import React from 'react';
import './PaymentPage.css';
import { useEffect } from 'react';

const PaymentPage = ({ onBack }) => {

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="payment-page">

      <div className="payment-container">
        <div className="payment-main-title">
          <h2>Proceed to Pay via QR / Credit / Debit Cards</h2>
        </div>

        <div className="payment-methods">
          {/* QR Payment Section */}
          <div className="payment-method qr-method">
            <div className="qr-section">
              <div className="qr-code-container">
                <div className="qr-code-placeholder">
                  {/* QR Code Pattern */}
                  <div className="qr-pattern">
                    <div className="qr-corner top-left"></div>
                    <div className="qr-corner top-right"></div>
                    <div className="qr-corner bottom-left"></div>
                    <div className="qr-dots">
                      <img
                        src={`https://res.cloudinary.com/dq7smhtlc/image/upload/scan_wsxud2.jpg?cb=${Date.now()}`}
                        alt="Scan"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <h3>Scan QR to pay via any UPI App (Gpay / Phonpe / Paytm)</h3>
          </div>

          {/* Card Payment Section */}
          <div className="payment-method card-method">
            <div className="card-section">
              <div className="cards-display">
                <div className="card visa-card">
                  <div className="card-logo">VISA</div>
                  <div className="card-number">•••• •••• •••• 1234</div>
                </div>
                <div className="card master-card">
                  <div className="card-logo">MC</div>
                  <div className="card-number">•••• •••• •••• 5678</div>
                </div>
              </div>
            </div>
            <h3>Pay via Debit / Credit Card</h3>
            <button className="card-button">Click Here to Proceed</button>
          </div>
        </div>

        {/* Trusted Companies Section */}
        <div className="trusted-section">
          <h2>Company Trusted us</h2>
          <div className="company-logos">
            <div className="logo-row">
              <div className="company-logo">
                <span>Genpact</span>
              </div>
              <div className="company-logo">
                <span>SYNOPSYS</span>
                <small>Silicon to Software</small>
              </div>
              <div className="company-logo tcs">
                <span>TCS</span>
                <small>TATA CONSULTANCY SERVICES</small>
              </div>
              <div className="company-logo">
                <span>cognizant</span>
              </div>
              <div className="company-logo">
                <span>Capgemini</span>
              </div>
              <div className="company-logo">
                <span>Infosys</span>
                <small>Navigate your next</small>
              </div>
            </div>
            <div className="logo-row">
              <div className="company-logo paypal">
                <span>PayPal</span>
              </div>
              <div className="company-logo">
                <span>HARMAN</span>
              </div>
              <div className="company-logo yash">
                <span>YASH</span>
                <small>More than you think</small>
              </div>
              <div className="company-logo spotify">
                <span>Spotify</span>
              </div>
              <div className="company-logo amazon">
                <span>amazon</span>
              </div>
              <div className="company-logo figma">
                <span>Figma</span>
              </div>
            </div>
            <div className="logo-row">
              <div className="company-logo">
                <span>Healthium</span>
              </div>
              <div className="company-logo">
                <span>DATAMATICS</span>
              </div>
              <div className="company-logo freelancer">
                <span>freelancer</span>
              </div>
              <div className="company-logo">
                <span>GILBARCO VEEDER-ROOT</span>
              </div>
              <div className="company-logo tyson">
                <span>Tyson</span>
              </div>
              <span className="more-text">....and Many More</span>
            </div>
          </div>
        </div>

        {/* Certification Section */}
        <div className="certification-section">
          <h2>Recommended And Certified By</h2>
          <div className="cert-container">
            <button className="nav-arrow left" onClick={() => { }}>
              ‹
            </button>
            <div className="cert-logos">
              <div className="cert-item">
                <div className="cert-logo iaf">
                  <div className="cert-circle">
                    <span>IAF</span>
                    <small>INTERNATIONAL ACCREDITATION FORUM</small>
                  </div>
                </div>
              </div>
              <div className="cert-item">
                <div className="cert-logo nabcb">
                  <div className="cert-circle">
                    <span>NABCB</span>
                    <small>ISMS 001</small>
                  </div>
                </div>
              </div>
            </div>
            <button className="nav-arrow right" onClick={() => { }}>
              ›
            </button>
          </div>
        </div>

        {/* Back Button */}
        {onBack && (
          <div className="back-section">
            <button className="back-button" onClick={onBack}>
              ← Back to Service Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;