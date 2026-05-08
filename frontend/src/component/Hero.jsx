import "./styles/style.css";

function Hero() {
  return (
    <section className="hero">

      <div className="container hero-wrapper">

        <div className="hero-content">

          <h1>
            One Hub.
            <br />
            All Business Solutions.
          </h1>

          <p>
            DPDOB connects businesses with trusted service providers.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Join as Business
            </button>

            <button className="secondary-btn">
              Join as Service Provider
            </button>

          </div>

        </div>

        <div className="hero-card">

          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
            alt="Business"
          />

          <h3>DPDOB Growth Partner</h3>

          <p>
            Empowering businesses with endless possibilities.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Hero;