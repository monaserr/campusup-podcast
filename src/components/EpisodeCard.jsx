import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { fmtDate, initials, sec } from '../data/data.js';
import { useApp } from '../context/AppContext.jsx';

export default function EpisodeCard({ ep, index = 0 }) {
  const s = sec(ep.section);
  const { togglePlay, player } = useApp();
  const reduce = useReducedMotion();
  const isCurrent = player.current?.id === ep.id;
  return (
    <motion.article
      className="ep-card"
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, threshold: 0.12 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={reduce ? undefined : { y: -8 }}
    >
      <button
        type="button"
        className={`ep-cover ${s.cover}`}
        onClick={() => togglePlay(ep.id)}
        aria-label={`Play ${ep.title}`}
      >
        <span className="ep-section-pill">{s.name}</span>
        <span className="cover-initials">{initials(ep.title)}</span>
        <img className="cover-img" src={ep.img} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
        <span className="ep-play">{isCurrent && player.playing ? '❚❚' : '▶'}</span>
      </button>
      <div className="ep-body">
        <h3>{ep.title}</h3>
        <p className="ep-desc">{ep.desc}</p>
        <div className="ep-meta">
          <span className="date-pill">📅 {fmtDate(ep.date)}</span>
          <span className="date-pill">⏱ {ep.mins} min</span>
          <Link className="read-more" to={`/episode/${ep.id}`}>Read More</Link>
        </div>
      </div>
    </motion.article>
  );
}
