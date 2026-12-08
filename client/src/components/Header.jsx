import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../data/content.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu when the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Home:N.G.D. Homoeopathic Pharmacy College and Hospital">
          <img
            src="/assets/images/HOSPITAL LOGO.jpg"
            alt="Hospital logo"
            width="64"
            height="64"
            className="brand-logo"
          />
          <span className="brand-text">
            <span className="brand-name">N.G.D. Homoeopathic Pharmacy College and Hospital</span>
            <span className="brand-sub">Charitable Homoeopathic Hospital</span>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" className="menu-bars" />
        </button>

        <nav id="primary-nav" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/appointment-request" className="nav-cta">
                Request appointment
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
