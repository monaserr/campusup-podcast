import { EPISODES, initials, sec } from '../data/data.js';
import { useApp } from '../context/AppContext.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Podcast() {
  const { player, togglePlay } = useApp();
  const feat = EPISODES[0];
  const s = sec(feat.section);

  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">PODCAST</p>
        <h1>This week on <span className="grad-text">CampusUp</span></h1>
      </div>
      <div className="wrap podcast-grid">
        <Reveal as="article" className={`featured ${s.cover}`}>
          <img className="cover-img" src={feat.img} alt="" onError={(e) => e.currentTarget.remove()} />
          <div className="feat-meta">
            <span>⭐ Featured</span><span>{s.name}</span><span>{feat.mins} min</span>
          </div>
          <h2>{feat.title}</h2>
          <p>{feat.desc}</p>
          <button type="button" className="btn btn-white" onClick={() => togglePlay(feat.id)}>
            {player.current?.id === feat.id && player.playing ? '❚❚ Pause episode' : '▶ Play episode'}
          </button>
        </Reveal>
        <div>
          <h2 className="queue-title">Up next in the queue</h2>
          <div className="queue">
            {EPISODES.slice(1, 7).map((ep, i) => {
              const isCurrent = player.current?.id === ep.id;
              return (
                <Reveal key={ep.id} delay={i * 0.05}>
                  <button
                    type="button"
                    className={`queue-item${isCurrent ? ' playing' : ''}`}
                    onClick={() => togglePlay(ep.id)}
                  >
                    <span className={`queue-cover ${sec(ep.section).cover}`}>
                      {initials(ep.title)}
                      <img className="cover-img" src={ep.img} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
                    </span>
                    <span>
                      <strong>{ep.title}</strong>
                      <small>{sec(ep.section).name} · {ep.mins} min · {ep.hosts}</small>
                    </span>
                    <span className="queue-play">{isCurrent && player.playing ? '❚❚' : '▶'}</span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
