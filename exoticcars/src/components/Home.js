import React, { useState } from "react";
import { Link } from "react-router-dom";
import cars from "../data/cars.json";

const categories = [
  { id: "all", label: "All cars" },
  { id: "sedan", label: "Sedans" },
  { id: "suv", label: "SUV & 4x4" },
  { id: "luxury", label: "Luxury" },
  { id: "exotic", label: "Exotic" },
];

function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const visibleCars = activeCategory === "all"
    ? cars
    : cars.filter((car) => car.category === activeCategory);

  return (
    <main className="home-page">
      <section className="home-hero">
        <img
          className="home-hero-image"
          src={`${process.env.PUBLIC_URL}/header-image.jpg`}
          alt="Sports car ready for a drive"
        />
        <div className="home-hero-shade" />
        <div className="home-hero-content">
          <p className="eyebrow">EXOTIC CARS · PAKISTAN</p>
          <h1>Find the right drive for every journey.</h1>
          <p>
            From family sedans to premium SUVs and performance cars, explore a
            fleet curated for your plans.
          </p>
          <div className="hero-actions">
            <a className="button-link button-primary" href="#fleet">
              Explore the fleet
            </a>
            <Link className="button-link button-ghost" to="/contact">
              Talk to the owner
            </Link>
          </div>
          <p className="hero-note">
            Every booking is confirmed directly with owner Naveen Haider.
          </p>
        </div>
      </section>

      <section className="fleet-section" id="fleet">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CHOOSE YOUR CATEGORY</p>
            <h2>A fleet for every kind of drive</h2>
          </div>
          <p className="fleet-note">
            Photos are credited below and may be cropped or resized. Some show
            a different year or trim; confirm the exact vehicle, availability
            and rates with the owner before booking.
          </p>
        </div>

        <div className="category-filters" aria-label="Filter cars by category">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={activeCategory === category.id ? "filter-button active" : "filter-button"}
              aria-pressed={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="vehicle-grid">
          {visibleCars.map((car) => (
            <article className="vehicle-card" key={car.id}>
              <div className="vehicle-image-wrap">
                <img
                  src={car.image}
                  alt={car.name}
                  className="vehicle-image"
                  loading="lazy"
                />
                <span className="vehicle-category">{car.categoryLabel}</span>
              </div>
              <p className="vehicle-photo-credit">
                Photo: <a href={car.imageSource} target="_blank" rel="noreferrer">{car.imageCredit}</a>
                {" · "}
                <a href={car.imageLicenseUrl} target="_blank" rel="noreferrer">{car.imageLicense}</a>
                {" · cropped/resized"}
              </p>
              <div className="vehicle-card-content">
                <h3>{car.name}</h3>
                <p>{car.description}</p>
                <div className="vehicle-card-footer">
                  <span>Ask for rates</span>
                  <Link to={`/register?car=${encodeURIComponent(car.id)}`}>
                    Book this car <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="booking-steps" aria-labelledby="booking-steps-heading">
        <div>
          <p className="eyebrow">SIMPLE & PERSONAL</p>
          <h2 id="booking-steps-heading">How booking works</h2>
        </div>
        <ol>
          <li><span>01</span><div><h3>Choose a car</h3><p>Pick a model and preferred dates.</p></div></li>
          <li><span>02</span><div><h3>Send a request</h3><p>Share your details using the booking form.</p></div></li>
          <li><span>03</span><div><h3>Confirm with Naveen</h3><p>Availability, rates and rental terms are confirmed with the owner.</p></div></li>
        </ol>
      </section>
    </main>
  );
}

export default Home;
