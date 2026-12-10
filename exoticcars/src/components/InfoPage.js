import React from "react";
import { Link, useParams } from "react-router-dom";

const pages = {
  booking: {
    title: "Booking process",
    intro: "Every request is reviewed and confirmed directly by owner Naveen Haider.",
    points: [
      "Choose a vehicle and enter your preferred pickup and return dates.",
      "Submit your contact details and agree to share the booking with the owner on WhatsApp.",
      "The owner confirms the exact vehicle, availability, rental rate and next steps with you.",
    ],
  },
  conditions: {
    title: "Rental conditions",
    intro: "A booking request is not a confirmed reservation until the owner confirms it with you.",
    points: [
      "A valid driving licence and identity verification are required; the owner will confirm eligibility before finalizing a rental.",
      "Rates, security deposit, mileage, fuel, insurance, delivery, late-return and cancellation terms are confirmed for each vehicle before payment.",
      "Vehicle availability can change, especially for luxury and exotic models. Please wait for direct confirmation before making travel plans.",
    ],
  },
  faq: {
    title: "Frequently asked questions",
    intro: "A few details to help you plan your rental request.",
    points: [
      "How much does a car cost? Rates depend on the vehicle and dates; contact the owner for a current quote.",
      "Are all listed vehicles available? No. The fleet is illustrative and availability must be confirmed with Naveen.",
      "How will I know my booking is confirmed? The owner will contact you after reviewing your request.",
    ],
  },
  privacy: {
    title: "Privacy information",
    intro: "We request only the details needed to respond to a rental enquiry.",
    points: [
      "Booking and contact form details are stored in the backend's server-side JSON file so the owner can follow up. The current site has no automatic data-retention or deletion process.",
      "Booking details are shared with the owner on WhatsApp only when the customer gives consent.",
      "Do not submit payment-card details or other information that the form does not request.",
    ],
  },
};

function InfoPage() {
  const { slug } = useParams();
  const page = pages[slug];

  if (!page) {
    return (
      <section className="info-page">
        <h2>Page not found</h2>
        <p>That information page does not exist.</p>
        <Link to="/">Return to the fleet</Link>
      </section>
    );
  }

  return (
    <main className="info-page">
      <p className="eyebrow">EXOTIC CARS · PAKISTAN</p>
      <h2>{page.title}</h2>
      <p>{page.intro}</p>
      <ul>
        {page.points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <p className="info-contact">
        Need help? <Link to="/contact">Contact Naveen Haider</Link>.
      </p>
    </main>
  );
}

export default InfoPage;
