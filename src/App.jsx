import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SearchOverlay from './components/SearchOverlay.jsx';
import PlayerBar from './components/PlayerBar.jsx';
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import Podcast from './pages/Podcast.jsx';
import EpisodeDetail from './pages/EpisodeDetail.jsx';
import PlayerPage from './pages/PlayerPage.jsx';
import Member from './pages/Member.jsx';
import Submit from './pages/Submit.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './pages/Admin.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const reduce = useReducedMotion();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <ScrollToTop />
      <main id="main" className="overflow-x-clip">
        <motion.div
          key={location.pathname}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/explore/:section" element={<Explore />} />
            <Route path="/podcast" element={<Podcast />} />
            <Route path="/episode/:id" element={<EpisodeDetail />} />
            <Route path="/player" element={<PlayerPage />} />
            <Route path="/member" element={<Member />} />
            <Route path="/submit" element={<Submit />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </main>
      <Footer />
      <SearchOverlay />
      <PlayerBar />
    </>
  );
}
