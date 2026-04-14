

function About() {
  return (
    <section className="about">
      <div className="about-container">

        {/* Left text */}
        <div className="about-text">
          <h2>About Us</h2>

          <p>
            We are a creative web development studio focused on building
            modern, fast and scalable digital products.
          </p>

          <p>
            Our goal is to turn ideas into real products with clean design
            and strong performance.
          </p>

          <button className="about-btn">Learn More</button>
        </div>

        {/* Right cards */}
        <div className="about-cards">

          <div className="card">
            <h3>Fast</h3>
            <p>Optimized performance for all devices.</p>
          </div>

          <div className="card">
            <h3>Modern</h3>
            <p>Clean UI/UX with latest design trends.</p>
          </div>

          <div className="card">
            <h3>Scalable</h3>
            <p>Built to grow with your business.</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;