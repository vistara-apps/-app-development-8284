import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { MarketFeed } from './pages/MarketFeed';
import { Analytics } from './pages/Analytics';
import { MarketDetail } from './pages/MarketDetail';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<MarketFeed />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/market/:id" element={<MarketDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;