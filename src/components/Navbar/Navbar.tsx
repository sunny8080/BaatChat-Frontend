import './Navbar.scss';
import bcLogo from '../../assets/logo/bc-logo.svg';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import BaatChatLogo from '../BaatChatLogo/BaatChatLogo';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="bc-Navbar flex justify-center">
      <div className="max-w-max-content w-full flex flex-row justify-between items-center">
        <div className="bc-nav-logo-container">
          <BaatChatLogo />
        </div>

        <ul className="bc-nav-links">
          <li>
            <a href="/#features">Features</a>
          </li>
          <li>
            <a href="/#howItWorks">How it works</a>
          </li>
          <li>
            <a href="/#techOrbit">Tech stack</a>
          </li>
          <li>
            <a href="/#openSource">Open source</a>
          </li>
        </ul>

        <div className="bc-nav-cta">
          <button className="bc-btn bc-btn-secondary" onClick={() => navigate('/auth')}>
            Sign in
          </button>
          <button className="bc-btn bc-btn-primary" onClick={() => navigate('/auth?mode=signup')}>
            Get Started
          </button>
        </div>

        {/* Hamburger Btn */}
        <div className="bc-hamburger" id="hamburgerBtn" onClick={() => setIsMobileMenuOpen(true)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Render Mobile Menu in body, so it can be in full screen  */}
      {createPortal(
        <div className={`bc-mobile-menu ${isMobileMenuOpen ? 'open' : 'close'}`}>
          <div className="bc-mobile-close-btn" onClick={() => setIsMobileMenuOpen(false)}>
            ✕
          </div>

          <div className="bc-nav-logo-container">
            <BaatChatLogo iconReq={false} />
          </div>

          <ul className="bc-mobile-nav-links">
            <li onClick={() => setIsMobileMenuOpen(false)}>
              <a href="/">Home</a>
            </li>
            <li onClick={() => setIsMobileMenuOpen(false)}>
              <a href="/#features">Features</a>
            </li>
            <li onClick={() => setIsMobileMenuOpen(false)}>
              <a href="/#howItWorks">How it works</a>
            </li>
            <li onClick={() => setIsMobileMenuOpen(false)}>
              <a href="/#techOrbit">Tech stack</a>
            </li>
            <li onClick={() => setIsMobileMenuOpen(false)}>
              <a href="/#openSource">Open source</a>
            </li>
          </ul>

          <div className="bc-mobile-nav-cta">
            <button className="bc-btn bc-btn-secondary" onClick={() => navigate('/auth')}>
              Sign in
            </button>
            <button className="bc-btn bc-btn-primary" onClick={() => navigate('/auth?mode=signup')}>
              Get Started
            </button>
          </div>
        </div>,
        document.getElementById('root')!,
        'bc-mobile-menu',
      )}
    </div>
  );
}

export default Navbar;
