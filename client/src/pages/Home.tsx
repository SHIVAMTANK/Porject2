import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <div className="container">
        <div className="hero">
          <h1>🏎️ Racing Predictions</h1>
          <p>Advanced ML-powered predictions for F1 racing strategies</p>
        </div>
        
        <div className="features">
          <div className="feature-card">
            <h2>Pit Stop Prediction</h2>
            <p>
              Predict optimal pit stop timing based on lap conditions, 
              tire life, weather, and track temperature.
            </p>
            <ul>
              <li>Lap Number</li>
              <li>Tyre Life</li>
              <li>Fresh Tyre Status</li>
              <li>Air & Track Temperature</li>
              <li>Rainfall Conditions</li>
            </ul>
            <Link to="/pit-stop" className="btn btn-primary">
              Try Pit Stop Prediction
            </Link>
          </div>
          
          <div className="feature-card">
            <h2>Compound Prediction</h2>
            <p>
              Predict the optimal tire compound selection based on 
              position, conditions, and race strategy.
            </p>
            <ul>
              <li>Lap Number & Position</li>
              <li>Tyre Life</li>
              <li>Fresh Tyre Status</li>
              <li>Air & Track Temperature</li>
              <li>Rainfall Conditions</li>
            </ul>
            <Link to="/compound" className="btn btn-primary">
              Try Compound Prediction
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

