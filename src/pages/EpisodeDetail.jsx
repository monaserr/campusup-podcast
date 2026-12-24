import { Link, useNavigate, useParams } from 'react-router-dom';
import { EPISODES, fmtDate, fmtTime, initials, sec } from '../data/data.js';
import { useApp } from '../context/AppContext.jsx';
import EpisodeCard from '../components/EpisodeCard.jsx';
import Reveal from '../components/Reveal.jsx';

export default function EpisodeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { togglePlay, loadEpisode, player } = useApp();
  const ep = EPISODES.find((e) => e.id === Number(id)) || EPISODES[0];
  const s = sec(ep.section);
  const related = EPISODES.filter((e) => e.id !== ep.id && e.section === ep.section)
    .concat(EPISODES.filter((e) => e.id !== ep.id && e.section !== ep.section))
    .slice(0, 3);

  const playChapter = (t) => {
    loadEpisode(ep.id, true, t);
    navigate('/player');
  };

  return (
    <div className="wrap pb-20">
      <Link className="text-link back-link" to="/explore">← Back to Explore</Link>
      <div className="detail-grid">
        <Reveal className={`detail-cover ${s.cover}`}>
          <span className="cover-initials">{initials(ep.title)}</span>
          <img className="cover-img" src={ep.img} alt="" onError={(e) => e.currentTarget.remove()} />
          <span className="cover-wave"><i /><i /><i /><i /><i /><i /><i /></span>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">{s.name.toUpperCase()} · {fmtDate(ep.date).toUpperCase()}</p>
          <h1>{ep.title}</h1>
          <p className="muted" style={{ marginTop: 14, fontSize: '1.08rem' }}>{ep.desc}</p>
          <p className="muted" style={{ marginTop: 12 }}>
            <strong style={{ color: 'var(--navy)' }}>Hosted by {ep.hosts}</strong>
            {' '}· {ep.mins} minutes · {ep.plays.toLocaleString()} plays
          </p>
          <div className="detail-actions">
            <button type="button" className="btn btn-primary" onClick={() => togglePlay(ep.id)}>
              {player.current?.id === ep.id && player.playing ? '❚❚ Pause episode' : '▶ Play episode'}
            </button>
            <Link className="btn btn-ghost" to={`/explore/${s.id}`}>More {s.name}</Link>
          </div>
          <h3 style={{ marginBottom: 14 }}>Chapters</h3>
          <div className="chapters">
            {ep.chapters.map(([t, name]) => (
              <button key={t} type="button" className="chapter" onClick={() => playChapter(t)}>
                <time>{fmtTime(t)}</time>
                <strong>{name}</strong>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
      <h2 className="related-title">Related episodes</h2>
      <div className="episode-grid">
        {related.map((r, i) => <EpisodeCard key={r.id} ep={r} index={i} />)}
      </div>
    </div>
  );
}
