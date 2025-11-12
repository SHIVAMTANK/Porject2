import React, { useState } from 'react';
import { predictCompound } from '../services/api';
import './Prediction.css';

interface CompoundInput {
  LapNumber: number;
  Position: number;
  TyreLife: number;
  FreshTyre: number;
  AirTemp: number;
  TrackTemp: number;
  Rainfall: number;
}

interface CompoundResult {
  recommendedCompound?: string;
  probabilities?: {
    Soft?: number;
    Medium?: number;
    Hard?: number;
    Intermediate?: number;
    Wet?: number;
  };
  confidence?: number;
  timestamp?: string;
}

const CompoundPrediction: React.FC = () => {
  const [formData, setFormData] = useState<CompoundInput>({
    LapNumber: 1,
    Position: 1,
    TyreLife: 0,
    FreshTyre: 0,
    AirTemp: 20,
    TrackTemp: 25,
    Rainfall: 0,
  });
  
  const [result, setResult] = useState<CompoundResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'Position' || name === 'FreshTyre' || name === 'Rainfall'
        ? parseInt(value)
        : parseFloat(value),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const prediction = await predictCompound(formData);
      setResult(prediction);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to make prediction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="prediction-page">
      <div className="container">
        <div className="card">
          <h2>Compound Prediction</h2>
          <p className="subtitle">
            Enter the current race conditions to predict optimal tire compound selection
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="LapNumber">Lap Number *</label>
                <input
                  type="number"
                  id="LapNumber"
                  name="LapNumber"
                  value={formData.LapNumber}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="Position">Position *</label>
                <input
                  type="number"
                  id="Position"
                  name="Position"
                  value={formData.Position}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="TyreLife">Tyre Life *</label>
                <input
                  type="number"
                  id="TyreLife"
                  name="TyreLife"
                  value={formData.TyreLife}
                  onChange={handleChange}
                  min="0"
                  step="0.1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="FreshTyre">Fresh Tyre *</label>
                <select
                  id="FreshTyre"
                  name="FreshTyre"
                  value={formData.FreshTyre}
                  onChange={handleChange}
                  required
                >
                  <option value="0">No (0)</option>
                  <option value="1">Yes (1)</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="AirTemp">Air Temperature (°C) *</label>
                <input
                  type="number"
                  id="AirTemp"
                  name="AirTemp"
                  value={formData.AirTemp}
                  onChange={handleChange}
                  step="0.1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="TrackTemp">Track Temperature (°C) *</label>
                <input
                  type="number"
                  id="TrackTemp"
                  name="TrackTemp"
                  value={formData.TrackTemp}
                  onChange={handleChange}
                  step="0.1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="Rainfall">Rainfall *</label>
                <select
                  id="Rainfall"
                  name="Rainfall"
                  value={formData.Rainfall}
                  onChange={handleChange}
                  required
                >
                  <option value="0">No (0)</option>
                  <option value="1">Yes (1)</option>
                </select>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Predicting...' : 'Predict Compound'}
            </button>
          </form>

          {error && (
            <div className="error">
              <strong>Error:</strong> {error}
            </div>
          )}

          {result && (
            <div className="result-card">
              <h3>Prediction Result</h3>
              {result.recommendedCompound && (
                <div className="result-item highlight">
                  <strong>Recommended Compound:</strong> {result.recommendedCompound}
                </div>
              )}
              {result.confidence && (
                <div className="result-item">
                  <strong>Confidence:</strong> {(result.confidence * 100).toFixed(2)}%
                </div>
              )}
              {result.probabilities && (
                <div className="probabilities">
                  <h4>Compound Probabilities:</h4>
                  <div className="probability-list">
                    {Object.entries(result.probabilities).map(([compound, probability]) => (
                      <div key={compound} className="probability-item">
                        <span className="compound-name">{compound}:</span>
                        <div className="probability-bar">
                          <div 
                            className="probability-fill"
                            style={{ width: `${(probability || 0) * 100}%` }}
                          >
                            {((probability || 0) * 100).toFixed(1)}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {result.timestamp && (
                <div className="result-item">
                  <strong>Timestamp:</strong> {new Date(result.timestamp).toLocaleString()}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompoundPrediction;

