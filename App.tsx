
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Airdrops from './pages/Airdrops';
import Detail from './pages/Detail';
import Connect from './pages/Connect';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/airdrops" element={<Airdrops />} />
          <Route path="/airdrops/:slug" element={<Detail />} />
          <Route path="/connect" element={<Connect />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
