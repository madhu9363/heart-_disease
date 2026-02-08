import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Predict from './pages/Predict';
// Added import for Predict component

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Placeholder for Prediction route */}
        <Route path="/predict" element={<Predict />} /> {/* Replaced placeholder with Predict component */}
      </Routes>
    </Router>
  );
}

export default App;
