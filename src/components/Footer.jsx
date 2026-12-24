import { Link } from 'react-router-dom';
import { SECTIONS } from '../data/data.js';
import { Logo } from './Header.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo light />
          <p>The university podcast made by students, for students. Don't just scroll — stay in the loop.</p>
        </div>
        <nav aria-label="Footer">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/podcast">Podcast</Link>
          <Link to="/member">Member</Link>
        </nav>
        <nav aria-label="Sections">
          <h3>Sections</h3>
          <span>
            {SECTIONS.map((s) => (
              <Link key={s.id} to={`/explore/${s.id}`}>{s.name}</Link>
            ))}
          </span>
        </nav>
        <nav aria-label="Team">
          <h3>Team</h3>
          <Link to="/submit">Submit a Story</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </div>
      <div className="wrap footer-base">
        <span>© 2026 CampusUp Media Team</span>
        <span>Made on campus, heard everywhere.</span>
        <span className="powered">
          Powered by{' '}
          <a href="https://www.linkedin.com/in/mohamed-nasser-9588a533b" target="_blank" rel="noopener noreferrer">
            MNX
          </a>
        </span>
      </div>
    </footer>
  );
}
