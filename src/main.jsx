import React from 'react';
import { createRoot } from 'react-dom/client';
// HashRouter (not BrowserRouter) so the static dist/ build works from any
// static file host or folder without server-side rewrites — every route
// lives after the # (e.g. #/explore, #/episode/3).
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { AppProvider } from './context/AppContext.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <AppProvider>
        <App />
      </AppProvider>
    </HashRouter>
  </React.StrictMode>,
);
