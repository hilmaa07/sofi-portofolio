import { NavLink } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <NavLink to="/" className="nav-logo footer-logo">
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>&lt;</span>
              <span>Hilma</span> < br />
              <span style={{ color: 'var(--accent)' }}>Portofolio</span>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>/&gt;</span>
            </NavLink>
            <p className="footer-tagline">Building digital experiences with passion and precision.</p>
          </div>
          <div className="footer-nav">
            <span className="footer-nav-title">Navigation</span>
            <nav className="footer-links">
              <NavLink to="/" className="footer-link">Home</NavLink>
              <NavLink to="/experience" className="footer-link">Experience</NavLink>
              <NavLink to="/project" className="footer-link">Projects</NavLink>
              <NavLink to="/about" className="footer-link">About</NavLink>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 . Built with Hilma Sofia Isnaini ❤️ using React + Vite</span>
          <span className="footer-tech">React · Bootstrap · Axios · json-server</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
