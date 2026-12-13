import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setMood,
  setBudget,
  fetchRandomPlan,
  savePlanToServer,
  deleteSavedPlan,
} from './store/plannerSlice';

const MOODS = [
  { value: 'lazy', label: 'Lazy' },
  { value: 'active', label: 'Active' },
  { value: 'adventurous', label: 'Adventurous' },
];

const BUDGET_SYMBOLS = {
  low: '$',
  medium: '$$',
  high: '$$$',
};

function App() {
  const dispatch = useDispatch();
  const { mood, budget, currentPlan, savedPlans, status, error } = useSelector(
    (state) => state.planner
  );

  const handleGenerate = () => {
    dispatch(fetchRandomPlan({ mood, budget }));
  };

  const handleSave = () => {
    if (currentPlan) {
      dispatch(savePlanToServer(currentPlan));
    }
  };

  return (
    <main className="planner-container">
      <h1>Weekend Planner</h1>

      <p className="subtitle">
        Not sure what to do this weekend? Let us plan it for you.
      </p>

      <section className="mood-section">
        <h2>Choose Your Mood</h2>
        <div className="mood-buttons">
          {MOODS.map((item) => (
            <button
              key={item.value}
              type="button"
              className={`mood-btn ${mood === item.value ? 'active' : ''}`}
              onClick={() => dispatch(setMood(item.value))}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="budget-section">
        <h2>Choose Your Budget</h2>
        <select
          id="budget"
          value={budget}
          onChange={(e) => dispatch(setBudget(e.target.value))}
        >
          <option value="low">$</option>
          <option value="medium">$$</option>
          <option value="high">$$$</option>
        </select>
      </section>

      <button
        type="button"
        className="action-btn"
        onClick={handleGenerate}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Loading...' : 'Generate Plan'}
      </button>

      {error && <p className="mb-3 fw-bold">{error}</p>}

      {currentPlan && (
        <section className="result-card">
          <h2>Your Weekend Plan</h2>

          <div id="plan-details">
            <p>
              <strong>Destination:</strong> {currentPlan.destination}
            </p>
            <p>
              <strong>Activity:</strong> {currentPlan.activity}
            </p>
            <p>
              <strong>Reward:</strong> {currentPlan.reward}
            </p>
            <p>
              <strong>Risk:</strong> {currentPlan.risk}
            </p>
            <p>
              <strong>Budget:</strong> {BUDGET_SYMBOLS[currentPlan.budget]}
            </p>
          </div>

          <div className="card-actions">
            <button type="button" onClick={handleGenerate}>
              Try Again
            </button>
            <button type="button" onClick={handleSave}>
              Save Plan
            </button>
          </div>
        </section>
      )}

      {savedPlans.length > 0 && (
        <section className="saved-list">
          <h2>Saved Plans ({savedPlans.length})</h2>
          {savedPlans.map((plan) => (
            <div key={plan.id} className="saved-item">
              <span>
                <strong>{plan.destination}</strong> — {plan.activity} (
                {BUDGET_SYMBOLS[plan.budget]})
              </span>
              <button
                type="button"
                onClick={() => dispatch(deleteSavedPlan(plan.id))}
              >
                Remove
              </button>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}

export default App;