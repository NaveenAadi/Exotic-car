import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [contactResult, setContactResult] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Message could not be sent.");
      }

      setContactResult(data);
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-page">
      <h2>Contact ExoticCars</h2>
      {submitted ? (
        <div>
          <p>Your message has been saved for Naveen Haider.</p>
          {contactResult.whatsappNotification.sent ? (
            <p>The owner has been notified on WhatsApp.</p>
          ) : (
            <p>
              Automatic WhatsApp notification was not sent:{" "}
              {contactResult.whatsappNotification.error}{" "}
              <a
                href={contactResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Send this message to Naveen on WhatsApp (03064436766)
              </a>
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          {error && <p className="form-error" role="alert">{error}</p>}
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />
          </label>

          <label>
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="example@mail.com"
            />
          </label>

          <label>
            Subject:
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="Subject of your message"
            />
          </label>

          <label>
            Message:
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Write your message here"
              rows="5"
            />
          </label>

          <button type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      )}

      <div className="contact-info">
        <h3>Contact Naveen Haider (Owner)</h3>
        <p>
          Phone: <a href="tel:+923064436766">03064436766</a>
        </p>
        <p>
          Email: <a href="mailto:naveenhaier969@gmail.com">naveenhaier969@gmail.com</a>
        </p>
        <p>
          WhatsApp:{" "}
          <a href="https://wa.me/923064436766" target="_blank" rel="noopener noreferrer">
            03064436766
          </a>
        </p>
      </div>
    </section>
  );
}

export default Contact;
