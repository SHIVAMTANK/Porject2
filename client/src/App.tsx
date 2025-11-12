import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PitStopPrediction from './pages/PitStopPrediction';
import CompoundPrediction from './pages/CompoundPrediction';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pit-stop" element={<PitStopPrediction />} />
          <Route path="/compound" element={<CompoundPrediction />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

