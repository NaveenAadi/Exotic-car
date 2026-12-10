import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import cars from "../data/cars.json";

function Register() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    licenseNumber: "",
    preferredCar: searchParams.get("car") || "",
    pickupDate: "",
    returnDate: "",
    shareViaWhatsApp: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);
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
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration could not be completed.");
      }

      setBookingResult(data);
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="register-page">
      <h2>Register to Rent a Car</h2>
      {submitted ? (
        <div>
          <p>
            Thank you, {formData.fullName}! Your booking has been saved for
            owner Naveen Haider.
          </p>
          {bookingResult.whatsappNotification.sent ? (
            <p>The owner has been notified on WhatsApp.</p>
          ) : (
            <p>
              Automatic WhatsApp notification was not sent:{" "}
              {bookingResult.whatsappNotification.error}{" "}
              <a
                href={bookingResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Send booking details to Naveen Haider on WhatsApp (03064436766)
              </a>
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="register-form">
          {error && <p className="form-error" role="alert">{error}</p>}
          <label>
            Full Name:
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Your full name"
            />
          </label>

          <label>
            Email Address:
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
            Phone Number:
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="03xx xxxxxxx or +92 3xx xxxxxxx"
            />
          </label>

          <label>
            Driver's License Number:
            <input
              type="text"
              name="licenseNumber"
              value={formData.licenseNumber}
              onChange={handleChange}
              required
              placeholder="Your license number"
            />
          </label>

          <label>
            Preferred Car Model:
            <select
              name="preferredCar"
              value={formData.preferredCar}
              onChange={handleChange}
              required
            >
              <option value="">Select a car</option>
              {cars.map((car) => (
                <option key={car.id} value={car.id}>{car.name}</option>
              ))}
            </select>
          </label>

          <label>
            Pickup Date:
            <input
              type="date"
              name="pickupDate"
              value={formData.pickupDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Return Date:
            <input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              required
            />
          </label>

          <label className="consent-label">
            <input
              type="checkbox"
              name="shareViaWhatsApp"
              checked={formData.shareViaWhatsApp}
              onChange={(event) =>
                setFormData((previous) => ({
                  ...previous,
                  shareViaWhatsApp: event.target.checked,
                }))
              }
              required
            />
            I agree to share my booking and contact details with owner Naveen
            Haider via WhatsApp.
          </label>

          <button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Register"}
          </button>
        </form>
      )}
    </section>
  );
}

export default Register;
