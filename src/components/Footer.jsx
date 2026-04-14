


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo / Brand */}
        <div className="footer-brand">
          <h2>ANRA<span>Studio</span></h2>
          <p>We build modern and fast web experiences.</p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </div>

        {/* Social */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ANRA Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}