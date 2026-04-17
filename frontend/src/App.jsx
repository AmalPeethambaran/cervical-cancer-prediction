import React, { useState } from 'react';
import PredictionForm from './components/PredictionForm';
import './App.css';

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Cervical Cancer Prediction AI</h1>
        <p>Advanced Machine Learning for Early Detection</p>
      </header>
      <main>
        <PredictionForm setResult={setResult} />
        {result && (
          <div className={`result-card ${result.prediction === 1 ? 'high-risk' : 'low-risk'}`}>
            <h2>Prediction Result</h2>
            <div className="result-content">
              <span className="risk-level">
                {result.prediction === 1 ? 'High Risk' : 'Low Risk'}
              </span>
              <span className="probability">
                Confidence: {(result.probability * 100).toFixed(2)}%
              </span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
