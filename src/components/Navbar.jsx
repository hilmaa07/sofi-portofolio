import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const navLinks = [
    { path: '/', label: 'Home', icon: '⌂' },
    { path: '/experience', label: 'Experience', icon: '◈' },
    { path: '/project', label: 'Project', icon: '◉' },
    { path: '/about', label: 'About', icon: '◎' },
  ];

  return (
    <>
      <nav className={`navbar-custom ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <NavLink to="/" className="nav-logo">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-text">Hilma</span>
            <span className="logo-accent">Portofolio <br /> </span>
            <span className="logo-bracket">/&gt;</span>
          </NavLink>

          <ul className="nav-links-desktop">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `nav-link-item ${isActive ? 'active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            className={`hamburger ${isOpen ? 'open' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            <span className="ham-line"></span>
            <span className="ham-line"></span>
            <span className="ham-line"></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(false)} />
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <span className="mobile-menu-title">Navigation</span>
        </div>
        <ul className="mobile-nav-links">
          {navLinks.map((link, index) => (
            <li
              key={link.path}
              className="mobile-nav-item"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <NavLink
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                <span className="mobile-nav-icon">{link.icon}</span>
                <span>{link.label}</span>
                <span className="mobile-nav-arrow">→</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-footer">
          <span>Built with React + Vite</span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
