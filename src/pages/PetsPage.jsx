import { Link } from 'react-router-dom';
import PetCard from '../components/PetCard.jsx';
import { pets } from '../data/pets.js';

export default function PetsPage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-card">
            <div className="kicker"><span className="kicker-dot"></span> Pets</div>
            <h1>Explore pets looking for a home.</h1>
            <p>
              Each profile includes personality notes and basic health info.
              If you want help choosing, send us your lifestyle and we’ll recommend options.
            </p>
            <div className="hero-actions">
              <Link className="btn primary" to="/contact">Get recommendations</Link>
              <Link className="btn" to="/about">Learn the process</Link>
            </div>
          </div>

          <div className="panel">
            <h2>Quick filters</h2>
            <p className="lead">Visual only — filters will be available soon.</p>
            <div className="hero-actions">
              <span className="badge">Dog</span>
              <span className="badge">Cat</span>
              <span className="badge">Small</span>
              <span className="badge">Calm</span>
              <span className="badge">Apartment-friendly</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Featured pets</h2>
          <p className="lead">Meet a few of our current favorites.</p>
          <div className="card-grid">
            {pets.map((pet) => <PetCard key={pet.name} {...pet} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Adoption fees</h2>
          <p className="lead">Fees support medical care and the shelter’s work.</p>
          <table className="table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Typically includes</th>
                <th>Fee</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Cat</td><td>Vaccines + microchip</td><td>€35–€60</td></tr>
              <tr><td>Small dog</td><td>Vaccines + microchip</td><td>€60–€90</td></tr>
              <tr><td>Large dog</td><td>Vaccines + microchip</td><td>€80–€120</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
