import { faBars, faIdCardAlt, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useCallback, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const Header = ({ onAccountClick, onLoginClick }) => {
  const toggleMenu = useCallback(() => {
    const navLinks = document.getElementById('navLinks');
    navLinks?.classList.toggle('active');
  }, []);

  useEffect(() => {
    let lastScroll = 0;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll <= 0) {
        document.body.classList.remove('scrolled-down', 'scrolled-up');
        return;
      }

      if (currentScroll > lastScroll) {
        document.body.classList.add('scrolled-down');
        document.body.classList.remove('scrolled-up');
      } else {
        document.body.classList.remove('scrolled-down');
        document.body.classList.add('scrolled-up');
      }

      lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header>
      <div className="navbar">
        <div className="navbar-container">
          <div>
            <Link to="/" className="logo">Quantora</Link>
          </div>

          <div className="hamburger" onClick={toggleMenu}>
            <FontAwesomeIcon icon={faBars} />
          </div>

          <div className="nav-links" id="navLinks">
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
            <NavLink to="/services" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Services</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>

            <div className="right-icons">
              <a className="membership-icon" title="Membership" onClick={onAccountClick}>
                <FontAwesomeIcon icon={faIdCardAlt} />
              </a>
              <a className="user-icon" title="Login" onClick={onLoginClick}>
                <FontAwesomeIcon icon={faUser} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
