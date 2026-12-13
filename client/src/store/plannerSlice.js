import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:5001/api/plans';

export const fetchRandomPlan = createAsyncThunk(
  'planner/fetchRandomPlan',
  async ({ mood, budget }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}?mood=${mood}&budget=${budget}`);
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.message || 'No plans found');
      return data;
    } catch {
      return rejectWithValue('Server is not responding. Check if port 5001 is running.');
    }
  }
);

export const savePlanToServer = createAsyncThunk(
  'planner/savePlanToServer',
  async (plan, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/saved`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(plan),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.message || 'Already saved');
      return data;
    } catch {
      return rejectWithValue('Error saving plan');
    }
  }
);

export const deleteSavedPlan = createAsyncThunk(
  'planner/deleteSavedPlan',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/saved/${id}`, { method: 'DELETE' });
      if (!response.ok) return rejectWithValue('Error deleting plan');
      return id;
    } catch {
      return rejectWithValue('Server error');
    }
  }
);

const plannerSlice = createSlice({
  name: 'planner',
  initialState: {
    mood: 'lazy',
    budget: 'low',
    currentPlan: null,
    savedPlans: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    setMood: (state, action) => { state.mood = action.payload; },
    setBudget: (state, action) => { state.budget = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRandomPlan.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchRandomPlan.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentPlan = action.payload;
      })
      .addCase(fetchRandomPlan.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(savePlanToServer.fulfilled, (state, action) => {
        state.savedPlans.push(action.payload);
      })
      .addCase(savePlanToServer.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deleteSavedPlan.fulfilled, (state, action) => {
        state.savedPlans = state.savedPlans.filter((p) => p.id !== action.payload);
      });
  },
});

export const { setMood, setBudget } = plannerSlice.actions;
export default plannerSlice.reducer;