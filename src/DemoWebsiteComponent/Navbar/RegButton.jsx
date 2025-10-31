import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import "./RegButton.css";

export default function RegisterFormModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [modalContainer, setModalContainer] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    schedule: "",
    timeSlot: "",
    mode: "",
  });

  useEffect(() => {
    let root = document.getElementById("modal-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "modal-root";
      document.body.appendChild(root);
    }
    setModalContainer(root);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        "https://defaultff36d087cdf0404f8ab6eace47cd06.b2.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/b33b203c55b64cd1b62ef507b9cfdeb8/triggers/manual/paths/invoke/?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=lVlRDhOLSOhEEzRSbvjJfIMRjtSRh8lTR2FSHGLAADc",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        console.log("Flow triggered successfully");
        setSubmitted(true);
      } else {
        console.error("Failed to trigger flow");
      }
    } catch (error) {
      console.error("Error:", error);
    }

    setTimeout(() => {
      setIsOpen(false);
      setSubmitted(false);
    }, 3000);
  };

  const modal =
    isOpen && modalContainer
      ? createPortal(
          <div
            className="modal-overlay"
            onClick={(e) => {
              // Allow clicking outside to close
              if (e.target.classList.contains("modal-overlay")) {
                setIsOpen(false);
              }
            }}
          >
            <div
              className="modal-content"
              onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
            >
              <span className="modal-close" onClick={() => setIsOpen(false)}>
                &times;
              </span>

              {!submitted ? (
                <>
                  <h2 className="modal-title">Register Now</h2>
                  <form onSubmit={handleSubmit} className="register-form">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        onChange={handleChange}
                        placeholder="Enter your name"
                      />
                    </div>

                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        onChange={handleChange}
                        placeholder="Enter your email"
                      />
                    </div>

                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div className="form-group">
                      <label>Schedule Coordinate</label>
                      <input
                        type="date"
                        name="schedule"
                        required
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label>Preferred Time Slot</label>
                      <div className="radio-group">
                        <label>
                          <input
                            type="radio"
                            name="timeSlot"
                            value="09-12"
                            onChange={handleChange}
                          />{" "}
                          09–12
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="timeSlot"
                            value="12-03"
                            onChange={handleChange}
                          />{" "}
                          12–03
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="timeSlot"
                            value="03-06"
                            onChange={handleChange}
                          />{" "}
                          03–06
                        </label>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Mode of Coordinate</label>
                      <div className="radio-group">
                        <label>
                          <input
                            type="radio"
                            name="mode"
                            value="call"
                            onChange={handleChange}
                          />{" "}
                          Call
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="mode"
                            value="sms"
                            onChange={handleChange}
                          />{" "}
                          SMS
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="mode"
                            value="email"
                            onChange={handleChange}
                          />{" "}
                          Email
                        </label>
                      </div>
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="btn-submit">
                        Submit
                      </button>
                      <button
                        type="button"
                        className="btn-cancel"
                        onClick={() => setIsOpen(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="success-message">
                  <h3>🎉 Thank You!</h3>
                  <p>
                    Thanks for your registration. Our team will reach out to you
                    soon!
                  </p>
                </div>
              )}
            </div>
          </div>,
          modalContainer
        )
      : null;

  return (
    <>
      <a
        href="#!"
        id="register-button"
        className="btn btn-primary"
        onClick={() => setIsOpen(true)}
      >
        Register
      </a>

      {modalContainer ? modal : null}
    </>
  );
}