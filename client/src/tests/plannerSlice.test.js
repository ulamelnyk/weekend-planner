import { describe, it, expect } from 'vitest';
import plannerReducer, { setMood, setBudget } from '../store/plannerSlice';

describe('plannerSlice reducer', () => {
  const initialState = {
    mood: 'lazy',
    budget: 'low',
    currentPlan: null,
    savedPlans: [],
    status: 'idle',
    error: null,
  };

  it('should update mood when setMood is dispatched', () => {
    const nextState = plannerReducer(initialState, setMood('adventurous'));
    expect(nextState.mood).toBe('adventurous');
  });

  it('should update budget when setBudget is dispatched', () => {
    const nextState = plannerReducer(initialState, setBudget('high'));
    expect(nextState.budget).toBe('high');
  });
});