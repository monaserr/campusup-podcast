import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

const NAV = [
  ['/', 'Home'],
  ['/explore', 'Explore'],
  ['/podcast', 'Podcast'],
  ['/member', 'Member'],
  ['/submit', 'Submit a Story'],
  ['/contact', 'Contact'],
];

export function Logo({ light = false }) {
  return (
    <Link className={`logo${light ? ' logo-light' : ''}`} to="/" aria-label="CampusUp home">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
      </span>
      <span className="logo-word">Campus<span>Up</span></span>
    </Link>
  );
}

export default function Header() {
  const { theme, toggleTheme, setSearchOpen } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (to) => {
    if (to === '/') return pathname === '/';
    if (to === '/explore') return pathname.startsWith('/explore') || pathname.startsWith('/episode');
    if (to === '/podcast') return pathname.startsWith('/podcast') || pathname.startsWith('/player');
    return pathname.startsWith(to);
  };

  return (
    <header className="header">
      <div className="wrap header-in">
        <Logo />
        <nav className={`nav${menuOpen ? ' open' : ''}`} aria-label="Main" onClick={() => setMenuOpen(false)}>
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} className={isActive(to) ? 'active' : undefined}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-btn" aria-label="Search episodes" onClick={() => setSearchOpen(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn"
            id="themeBtn"
            aria-label="Toggle dark mode"
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
          >
            <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a6.8 6.8 0 0 0 9.5 9.5Z" />
            </svg>
            <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
            </svg>
          </button>
          <Link className="avatar" to="/member" aria-label="Your member dashboard">
            MN
            <img className="cover-img" src="images/avatar.jpg" alt="" onError={(e) => e.currentTarget.remove()} />
          </Link>
          <button
            type="button"
            className="icon-btn burger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
