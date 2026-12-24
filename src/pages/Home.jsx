import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EPISODES, FAQS, SECTIONS } from '../data/data.js';
import EpisodeCard from '../components/EpisodeCard.jsx';
import Reveal from '../components/Reveal.jsx';

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const heroItem = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] } },
};

function Counter({ target }) {
  const [value, setValue] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { setValue(target); return undefined; }
    const start = performance.now();
    const dur = 1400;
    let raf;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, reduce]);
  return <strong>{value}</strong>;
}

function FaqItem({ q, a, index }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal className={`faq-item${open ? ' open' : ''}`} delay={index * 0.05}>
      <button type="button" className="faq-q" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {q}<span className="chev">▾</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq-a"
            style={{ maxHeight: 'none' }}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

const STEPS = [
  ['01', 'Upload content', 'Send your audio, video or written story through the member form in under two minutes.'],
  ['02', 'We review & polish', 'Our student editors check quality, tidy the audio and write your episode notes.'],
  ['03', 'Schedule the drop', 'Your story gets a slot in the weekly line-up and a cover card of its own.'],
  ['04', 'Publish', 'It goes live for the whole university — share the link and watch the plays roll in.'],
];

export default function Home() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const latest = [...EPISODES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const floatAnim = (dur, reverse = false) =>
    reduce ? {} : { animate: { y: [0, -16, 0], rotate: reverse ? [0.6, -0.4, 0.6] : [-0.4, 0.6, -0.4] },
      transition: { duration: dur, repeat: Infinity, ease: 'easeInOut' } };

  return (
    <>
      <div className="hero">
        <div className="hero-blob b1" aria-hidden="true" />
        <div className="hero-blob b2" aria-hidden="true" />
        <div className="wrap hero-grid">
          <motion.div className="hero-copy" variants={heroContainer} initial={reduce ? false : 'hidden'} animate="show">
            <motion.p className="eyebrow" variants={heroItem}><span className="dot" /> THE UNIVERSITY PODCAST</motion.p>
            <motion.h1 variants={heroItem}>
              Don't Just Scroll.<br /><span className="grad-text">Stay In The Loop.</span>
            </motion.h1>
            <motion.p className="hero-sub" variants={heroItem}>
              Real stories from lecture halls, labs, courts and dorms — told by the students living them. Press play and hear your campus.
            </motion.p>
            <motion.div className="hero-cta" variants={heroItem}>
              <Link className="btn btn-primary" to="/podcast">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg> Start Listening
              </Link>
              <Link className="btn btn-ghost" to="/explore">Explore Stories</Link>
            </motion.div>
            <motion.div className="hero-stats" variants={heroItem}>
              <div><Counter target={120} /><span>+ episodes</span></div>
              <div><Counter target={6} /><span>sections</span></div>
              <div><Counter target={48} /><span>student hosts</span></div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <motion.div className="phone phone-main" style={{ animation: 'none' }} {...floatAnim(6)}>
              <div className="phone-notch" />
              <p className="phone-eyebrow">NOW PLAYING</p>
              <div className="phone-cover cover-tech">
                <span className="cover-initials">AI</span>
                <img className="cover-img" src="images/hero-mic.jpg" alt="" onError={(e) => e.currentTarget.remove()} />
                <span className="cover-wave"><i /><i /><i /><i /><i /><i /><i /></span>
              </div>
              <h3>AI Workshop Opens Registration</h3>
              <p className="phone-meta">Tech · with Sara &amp; Omar</p>
              <div className="phone-progress"><span /></div>
              <div className="phone-controls"><span>⏮</span><span className="phone-play">▶</span><span>⏭</span></div>
            </motion.div>
            <motion.div className="float-card fc1" style={{ animation: 'none' }} {...floatAnim(7, true)}>
              <span className="fc-cover cover-sports">⚽
                <img className="cover-img" src="images/ep05-matchday.jpg" alt="" onError={(e) => e.currentTarget.remove()} />
              </span>
              <div><strong>Matchday: The Final Whistle</strong><small>Sports · 24 min</small></div>
              <span className="fc-play">▶</span>
            </motion.div>
            <motion.div className="float-card fc2" style={{ animation: 'none' }} {...floatAnim(8)}>
              <span className="fc-cover cover-med">✚
                <img className="cover-img" src="images/ep04-night-shift.jpg" alt="" onError={(e) => e.currentTarget.remove()} />
              </span>
              <div><strong>Night Shift Diaries</strong><small>Medicine · 31 min</small></div>
              <span className="fc-play">▶</span>
            </motion.div>
            <div className="orbit-badge">
              <svg viewBox="0 0 100 100">
                <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <text><textPath href="#circ">CAMPUSUP • STAY IN THE LOOP • CAMPUSUP • </textPath></text>
              </svg>
              <span>▶</span>
            </div>
          </motion.div>
        </div>

        <div className="wrap">
          <div className="circle-row" role="list" aria-label="Sections">
            {SECTIONS.map((s, i) => (
              <motion.span
                key={s.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
              >
                <Link className="circle-item" role="listitem" to={`/explore/${s.id}`}>
                  <span className="circle-ring">
                    <span className={`circle-face ${s.cover}`}>
                      {s.icon}
                      <img className="cover-img" src={s.img} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
                    </span>
                  </span>
                  {s.name}
                </Link>
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      <section className="section wrap">
        <Reveal as="p" className="eyebrow">SECTIONS</Reveal>
        <Reveal className="section-head">
          <h2>Pick Your Section</h2>
          <Link className="text-link" to="/explore">View all episodes →</Link>
        </Reveal>
        <div className="section-grid">
          {SECTIONS.map((s, i) => {
            const n = EPISODES.filter((e) => e.section === s.id).length;
            return (
              <Reveal key={s.id} delay={(i % 3) * 0.08}>
                <button
                  type="button"
                  className={`section-card ${s.cover} w-full`}
                  onClick={() => navigate(`/explore/${s.id}`)}
                >
                  <img className="cover-img" src={s.img} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
                  <span className="sc-icon">{s.icon}</span>
                  <span className="sc-count">{n} episodes</span>
                  <h3>{s.name}</h3>
                  <p>{s.blurb}</p>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section wrap">
        <Reveal as="p" className="eyebrow">LATEST EPISODES</Reveal>
        <Reveal className="section-head">
          <h2>Pick a Story. Start Watching.</h2>
          <Link className="text-link" to="/explore">Browse the library →</Link>
        </Reveal>
        <div className="episode-grid">
          {latest.map((ep, i) => <EpisodeCard key={ep.id} ep={ep} index={i} />)}
        </div>
      </section>

      <section className="wrap">
        <Reveal
          className="cta-band"
          style={{
            backgroundImage:
              'linear-gradient(120deg, rgba(0,52,160,.88), rgba(0,102,255,.82) 45%, rgba(108,77,255,.85)), url("images/cta-students.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="cta-rings" aria-hidden="true" />
          <h2>Want to Share a Story?<br />Join Our Media Team</h2>
          <p>Record it, write it, film it — if it happened on campus, it belongs on CampusUp. No experience needed, just a story worth hearing.</p>
          <div className="cta-actions">
            <Link className="btn btn-white" to="/submit">Submit a Story</Link>
            <Link className="btn btn-outline-white" to="/member">Become a Member</Link>
          </div>
        </Reveal>
      </section>

      <section className="section wrap">
        <Reveal as="p" className="eyebrow">HOW IT WORKS</Reveal>
        <Reveal as="h2">From Upload to Published.</Reveal>
        <ol className="steps">
          {STEPS.map(([num, title, text], i) => (
            <Reveal as="li" key={num} className="step" delay={i * 0.08}>
              <span className="step-num">{num}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section wrap faq-wrap">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2>Have A Question?</h2>
          <p className="muted">
            Everything students ask us before their first episode. Still curious?{' '}
            <Link className="text-link" to="/contact">Talk to the team →</Link>
          </p>
        </Reveal>
        <div className="faq">
          {FAQS.map(([q, a], i) => <FaqItem key={q} q={q} a={a} index={i} />)}
        </div>
      </section>
    </>
  );
}
