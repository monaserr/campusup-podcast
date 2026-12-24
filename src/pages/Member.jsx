import { Link } from 'react-router-dom';
import { EPISODES } from '../data/data.js';
import { useApp } from '../context/AppContext.jsx';
import EpisodeCard from '../components/EpisodeCard.jsx';
import Reveal from '../components/Reveal.jsx';

export const statusClass = (st) =>
  ({ Published: 'status-published', 'In review': 'status-review', Draft: 'status-draft', Rejected: 'status-rejected' }[st] || 'status-draft');

const STATS = [
  ['🎧', 14, 'Episodes listened'],
  ['🔖', 6, 'Saved stories'],
  ['📤', 2, 'Stories submitted'],
  ['⭐', 1, 'Featured episode'],
];

const RECO_TITLES = [
  'AI Workshop Opens Registration',
  'Day in the Life: Engineering Life',
  'Alumni Panel: From Campus to Career',
];

export default function Member() {
  const { submissions } = useApp();
  return (
    <>
      <div className="wrap page-head member-head">
        <div>
          <p className="eyebrow">MEMBER</p>
          <h1>Welcome back, Mohamed 👋</h1>
          <p className="muted">Your feed, your submissions and what's next — all in one place.</p>
        </div>
        <Link className="btn btn-primary" to="/submit">+ New submission</Link>
      </div>
      <div className="wrap stat-chips">
        {STATS.map(([icon, n, label], i) => (
          <Reveal key={label} className="stat-chip" delay={i * 0.06}>
            <span className="stat-icon">{icon}</span>
            <strong>{n}</strong>
            <span>{label}</span>
          </Reveal>
        ))}
      </div>
      <div className="wrap">
        <h2 className="block-title">My Feed</h2>
        <div className="episode-grid">
          {EPISODES.slice(3, 6).map((ep, i) => <EpisodeCard key={ep.id} ep={ep} index={i} />)}
        </div>
      </div>
      <div className="wrap">
        <h2 className="block-title">Recommended for you</h2>
        <div className="episode-grid">
          {RECO_TITLES.map((t, i) => (
            <EpisodeCard key={t} ep={EPISODES.find((e) => e.title === t)} index={i} />
          ))}
        </div>
      </div>
      <div className="wrap pb-16">
        <h2 className="block-title">My submissions</h2>
        <div className="submission-list">
          {submissions.map((s, i) => (
            <Reveal key={`${s.title}-${i}`} className="sub-item" delay={i * 0.04}>
              <div>
                <strong>{s.title}</strong>
                <small>{s.section} · Submitted {s.date}</small>
              </div>
              <span className={`status ${statusClass(s.status)}`}>{s.status}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
