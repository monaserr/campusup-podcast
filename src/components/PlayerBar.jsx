import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { fmtTime, initials, sec } from '../data/data.js';
import { useApp } from '../context/AppContext.jsx';

export default function PlayerBar() {
  const { player, togglePlay, stepEpisode } = useApp();
  const navigate = useNavigate();
  const ep = player.current;
  const total = ep ? ep.mins * 60 : 0;
  const pct = ep ? Math.min(100, (player.position / total) * 100) : 0;

  return (
    <AnimatePresence>
      {ep && (
        <motion.div
          className="player-bar"
          initial={{ opacity: 0, y: 34, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 34, x: '-50%' }}
          transition={{ duration: 0.45, ease: [0.2, 0.9, 0.3, 1.1] }}
        >
          <button type="button" className={`pb-cover ${sec(ep.section).cover}`} aria-label="Open player" onClick={() => navigate('/player')}>
            <span>{initials(ep.title)}</span>
            <img className="cover-img" src={ep.img} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          </button>
          <div className="pb-meta">
            <strong>{ep.title}</strong>
            <small>{sec(ep.section).name} · {ep.hosts}</small>
          </div>
          <div className="pb-wave" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <button type="button" className="ctrl" aria-label="Previous episode" onClick={() => stepEpisode(-1)}>⏮</button>
          <button type="button" className="ctrl ctrl-main ctrl-sm" aria-label="Play or pause" onClick={() => togglePlay()}>
            {player.playing ? '❚❚' : '▶'}
          </button>
          <button type="button" className="ctrl" aria-label="Next episode" onClick={() => stepEpisode(1)}>⏭</button>
          <span className="pb-time">{fmtTime(player.position)} / {fmtTime(total)}</span>
          <div className="pb-progress"><span style={{ width: `${pct}%` }} /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
