import React, { useState } from "react";

const FORM_ENDPOINT = "https://formspree.io/f/mandbjak";

export default function Contact() {
  const [status, setStatus] = useState({ success: false, error: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ success: false, error: false });
    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: form.method,
        body: data,
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        setStatus({ success: true, error: false });
        form.reset();
        setTimeout(() => setStatus({ success: false, error: false }), 5000);
      } else {
        setStatus({ success: false, error: true });
      }
    } catch (err) {
      setStatus({ success: false, error: true });
    }
  };

  return (
    <div className="contact-section">
      <h2>Contact Me</h2>
      <div className="contact-grid">
        <div className="contact-info">
          <h3>Say Hello!</h3>
          <p>Email: <a href="mailto:jamesfrances.zamora@vsu.edu.ph">jamesfrances.zamora@vsu.edu.ph</a></p>
          <p>Phone: <a href="tel:+639567646896">+63 956 764 6896</a></p>
          <p>Address: Matlang, Isabel, Leyte</p>

          {/* Map below the contact details as requested */}
          <div className="map-wrapper contact-map">
            <iframe
              title="VSU Isabel Map"
              src="https://www.google.com/maps?q=Visayas+State+University+Isabel&z=15&output=embed"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>

        <div className="contact-form">
          <form id="contactForm" method="POST" action={FORM_ENDPOINT} onSubmit={handleSubmit}>
            <label htmlFor="name">Name*</label>
            <input id="name" name="name" required />

            <label htmlFor="email">Email*</label>
            <input id="email" name="_replyto" type="email" required />

            <label htmlFor="message">Message*</label>
            <textarea id="message" name="message" rows="6" required />

            <button type="submit" className="submit-btn">Send Message</button>

            <p className={`success-message ${status.success ? "visible" : ""}`}>Message sent successfully!</p>
            <p className={`error-message ${status.error ? "visible" : ""}`}>Error sending message. Please try again later.</p>
          </form>
        </div>
      </div>
    </div>
  );
}