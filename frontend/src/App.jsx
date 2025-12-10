import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ExternalPlayerView from './pages/ExternalPlayerView';
import Home from './pages/Home';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <nav>
          <Link to="/">Home</Link> {' | '}
          <Link to="/external">Search Player</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/external" element={<ExternalPlayerView />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
