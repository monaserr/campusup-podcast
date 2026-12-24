import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { EPISODES, INITIAL_REVIEW_QUEUE, INITIAL_SUBMISSIONS } from '../data/data.js';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  /* ---------- theme (persistent dark mode) ---------- */
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('campusup-theme') || 'light'; } catch { return 'light'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('campusup-theme', theme); } catch { /* private mode */ }
  }, [theme]);
  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);

  /* ---------- search overlay ---------- */
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  /* ---------- submissions / admin queue (shared state) ---------- */
  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS);
  const [reviewQueue, setReviewQueue] = useState(INITIAL_REVIEW_QUEUE);
  const [adminCounts, setAdminCounts] = useState({ published: 128, members: 1240, plays: 86400 });

  const addSubmission = useCallback(({ title, section }) => {
    const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    setSubmissions((s) => [{ title, section, date, status: 'In review' }, ...s]);
    setReviewQueue((q) => [{ title, author: 'Mohamed Nasser', section, date: 'Just now' }, ...q]);
  }, []);

  const approveReview = useCallback((index) => {
    setReviewQueue((q) => q.filter((_, i) => i !== index));
    setAdminCounts((c) => ({ ...c, published: c.published + 1 }));
  }, []);
  const rejectReview = useCallback((index) => {
    setReviewQueue((q) => q.filter((_, i) => i !== index));
  }, []);

  /* ---------- simulated player ---------- */
  const [current, setCurrent] = useState(null);
  const [playing, setPlayingState] = useState(false);
  const [position, setPosition] = useState(0);
  const [speed, setSpeed] = useState(1);
  const stateRef = useRef({ current, playing, speed });
  stateRef.current = { current, playing, speed };

  const loadEpisode = useCallback((id, autoplay = true, startAt = 0) => {
    const ep = EPISODES.find((e) => e.id === id);
    if (!ep) return;
    setCurrent((prev) => {
      if (!prev || prev.id !== id) setPosition(startAt);
      else if (startAt) setPosition(startAt);
      return ep;
    });
    if (autoplay) setPlayingState(true);
  }, []);

  const togglePlay = useCallback((id) => {
    const { current: cur, playing: isPlaying } = stateRef.current;
    if (id && (!cur || cur.id !== id)) {
      loadEpisode(id, true);
      return;
    }
    if (!cur) {
      loadEpisode(EPISODES[0].id, true);
      return;
    }
    setPlayingState(!isPlaying);
  }, [loadEpisode]);

  const stepEpisode = useCallback((dir) => {
    const { current: cur, playing: isPlaying } = stateRef.current;
    const idx = cur ? EPISODES.findIndex((e) => e.id === cur.id) : 0;
    const next = EPISODES[(idx + dir + EPISODES.length) % EPISODES.length];
    setCurrent(next);
    setPosition(0);
    if (!isPlaying) setPlayingState(false);
  }, []);

  const seekTo = useCallback((seconds) => setPosition(seconds), []);

  useEffect(() => {
    if (!playing || !current) return undefined;
    const timer = setInterval(() => {
      setPosition((pos) => {
        const total = current.mins * 60;
        const nextPos = pos + 0.25 * stateRef.current.speed;
        if (nextPos >= total) {
          // advance to the next episode, keep playing
          const idx = EPISODES.findIndex((e) => e.id === current.id);
          setCurrent(EPISODES[(idx + 1) % EPISODES.length]);
          return 0;
        }
        return nextPos;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [playing, current]);

  useEffect(() => {
    document.body.classList.toggle('has-player', Boolean(current));
    document.body.classList.toggle('is-playing', playing);
  }, [current, playing]);

  const value = useMemo(() => ({
    theme, toggleTheme,
    searchOpen, setSearchOpen,
    submissions, reviewQueue, adminCounts, addSubmission, approveReview, rejectReview,
    player: { current, playing, position, speed },
    loadEpisode, togglePlay, stepEpisode, seekTo, setSpeed,
    setPlaying: setPlayingState,
  }), [theme, toggleTheme, searchOpen, submissions, reviewQueue, adminCounts,
    addSubmission, approveReview, rejectReview, current, playing, position, speed,
    loadEpisode, togglePlay, stepEpisode, seekTo]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
