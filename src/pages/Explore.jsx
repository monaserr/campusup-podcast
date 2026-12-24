import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EPISODES, SECTIONS, sec } from '../data/data.js';
import EpisodeCard from '../components/EpisodeCard.jsx';
import Reveal from '../components/Reveal.jsx';

const SORTERS = {
  new: (a, b) => b.date.localeCompare(a.date),
  old: (a, b) => a.date.localeCompare(b.date),
  plays: (a, b) => b.plays - a.plays,
  short: (a, b) => a.mins - b.mins,
  az: (a, b) => a.title.localeCompare(b.title),
};

export default function Explore() {
  const { section } = useParams();
  const [filter, setFilter] = useState(section && sec(section) ? section : 'all');
  const [sort, setSort] = useState('new');

  useEffect(() => {
    if (section && sec(section)) setFilter(section);
  }, [section]);

  const list = useMemo(() => {
    const filtered = EPISODES.filter((e) => filter === 'all' || e.section === filter);
    return [...filtered].sort(SORTERS[sort]);
  }, [filter, sort]);

  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">EXPLORE</p>
        <h1>Every story on campus,<br /><span className="grad-text">in one place.</span></h1>
      </div>
      <div className="wrap toolbar">
        <div className="chips" role="group" aria-label="Filter by section">
          {[{ id: 'all', name: 'All sections' }, ...SECTIONS].map((s) => (
            <button
              key={s.id}
              type="button"
              className={`chip${filter === s.id ? ' active' : ''}`}
              onClick={() => setFilter(s.id)}
            >
              {s.name}
            </button>
          ))}
        </div>
        <label className="sort-label">
          Sort
          <select aria-label="Sort episodes" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
            <option value="plays">Most played</option>
            <option value="short">Shortest first</option>
            <option value="az">Title A–Z</option>
          </select>
        </label>
      </div>
      <div className="wrap pb-20">
        <p className="result-count" role="status">
          {list.length} {list.length === 1 ? 'episode' : 'episodes'}
          {filter === 'all' ? ' across every section' : ` in ${sec(filter).name}`}
        </p>
        <div className="episode-grid">
          {list.map((ep, i) => <EpisodeCard key={`${filter}-${sort}-${ep.id}`} ep={ep} index={i} />)}
        </div>
        {list.length === 0 && (
          <p className="empty">
            No episodes in this section yet — be the first to{' '}
            <Link className="text-link" to="/submit">submit a story</Link>.
          </p>
        )}
      </div>
    </>
  );
}
