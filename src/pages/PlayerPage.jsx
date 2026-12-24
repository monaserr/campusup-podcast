import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { EPISODES, fmtDate, fmtTime, initials, sec } from '../data/data.js';
import { useApp } from '../context/AppContext.jsx';
import Reveal from '../components/Reveal.jsx';

const WAVE_BARS = 56;
const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

export default function PlayerPage() {
  const { player, togglePlay, stepEpisode, seekTo, setSpeed, loadEpisode } = useApp();
  const ep = player.current || EPISODES[0];

  useEffect(() => {
    if (!player.current) loadEpisode(EPISODES[0].id, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const bars = useMemo(
    () => Array.from({ length: WAVE_BARS }, (_, i) => ({
      height: 14 + Math.round(38 * Math.abs(Math.sin(i * 1.7)) * (0.5 + ((i * 37) % 10) / 14)),
      delay: (i % 9) * 0.09,
    })),
    [],
  );

  const total = ep.mins * 60;
  const pct = Math.min(100, (player.position / total) * 100);
  const s = sec(ep.section);

  return (
    <div className="wrap player-page">
      <Link className="text-link back-link" to="/podcast">← Back to Podcast</Link>
      <Reveal className="player-card">
        <div className={`player-cover ${s.cover}`}>
          <span className="cover-initials">{initials(ep.title)}</span>
          <img
            key={ep.id}
            className="cover-img"
            src={ep.img}
            alt=""
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
        <p className="eyebrow">{s.name.toUpperCase()} · {fmtDate(ep.date).toUpperCase()}</p>
        <h1>{ep.title}</h1>
        <p className="muted">Hosted by {ep.hosts} · {ep.mins} minutes</p>
        <div className="waveform" aria-hidden="true">
          {bars.map((bar, i) => (
            <i
              key={i}
              className={(i / WAVE_BARS) * 100 <= pct ? 'played' : undefined}
              style={{ height: bar.height, animationDelay: `${bar.delay}s` }}
            />
          ))}
        </div>
        <input
          type="range"
          className="seek-bar"
          min="0"
          max="1000"
          value={Math.round(pct * 10)}
          aria-label="Seek"
          style={{ '--fill': `${pct}%` }}
          onChange={(e) => seekTo((Number(e.target.value) / 1000) * total)}
        />
        <div className="time-row">
          <span>{fmtTime(player.position)}</span>
          <span>{fmtTime(total)}</span>
        </div>
        <div className="player-controls">
          <button type="button" className="ctrl" aria-label="Previous episode" onClick={() => stepEpisode(-1)}>⏮</button>
          <button type="button" className="ctrl ctrl-main" aria-label="Play or pause" onClick={() => togglePlay()}>
            {player.playing ? '❚❚' : '▶'}
          </button>
          <button type="button" className="ctrl" aria-label="Next episode" onClick={() => stepEpisode(1)}>⏭</button>
        </div>
        <div className="speed-row" role="group" aria-label="Playback speed">
          <span>Speed</span>
          {SPEEDS.map((sp) => (
            <button
              key={sp}
              type="button"
              className={player.speed === sp ? 'active' : undefined}
              onClick={() => setSpeed(sp)}
            >
              {sp}×
            </button>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
