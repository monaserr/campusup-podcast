import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { EPISODES, initials, sec } from '../data/data.js';
import { useApp } from '../context/AppContext.jsx';

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      const t = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EPISODES.slice(0, 5);
    return EPISODES.filter((e) =>
      `${e.title} ${sec(e.section).name} ${e.hosts} ${e.desc}`.toLowerCase().includes(q));
  }, [query]);

  const q = query.trim();
  const hint = q
    ? results.length
      ? `${results.length} result${results.length > 1 ? 's' : ''} for “${q.toLowerCase()}”`
      : `No matches for “${q.toLowerCase()}” — try a section like Tech or Sports.`
    : 'Popular right now — or start typing to search every episode.';

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search episodes"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}
        >
          <motion.div
            className="search-box"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.2, 0.9, 0.3, 1.1] }}
          >
            <div className="search-input-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                placeholder="Search episodes, sections, hosts…"
                autoComplete="off"
                aria-label="Search episodes"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="button" className="icon-btn" aria-label="Close search" onClick={() => setSearchOpen(false)}>✕</button>
            </div>
            <p className="search-hint">{hint}</p>
            <div className="search-results">
              {results.map((ep) => (
                <button
                  key={ep.id}
                  type="button"
                  className="search-item"
                  onClick={() => { setSearchOpen(false); navigate(`/episode/${ep.id}`); }}
                >
                  <span className={`queue-cover ${sec(ep.section).cover}`}>
                    {initials(ep.title)}
                    <img className="cover-img" src={ep.img} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
                  </span>
                  <span>
                    <strong>{ep.title}</strong>
                    <small>{sec(ep.section).name} · {ep.mins} min · {ep.hosts}</small>
                  </span>
                  <span className="queue-play">▶</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
