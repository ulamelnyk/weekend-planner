import express from 'express';
import cors from 'cors';
import { weekendPlans } from './plansData.js';

const app = express();
const PORT = 5001;

// Middleware
app.use(cors());
app.use(express.json());

let savedPlans = [];

app.get('/api/plans', (req, res) => {
  const { mood, budget } = req.query;

  const filteredPlans = weekendPlans.filter((plan) => {
    const matchMood = mood ? plan.mood === mood.toLowerCase() : true;
    const matchBudget = budget ? plan.budget === budget.toLowerCase() : true;
    return matchMood && matchBudget;
  });

  if (filteredPlans.length === 0) {
    return res.status(404).json({ message: 'No plans found for selected filters' });
  }

  const randomIndex = Math.floor(Math.random() * filteredPlans.length);
  const selectedPlan = filteredPlans[randomIndex];

  res.status(200).json(selectedPlan);
});

app.get('/api/plans/saved', (req, res) => {
  res.status(200).json(savedPlans);
});

app.post('/api/plans/saved', (req, res) => {
  const planToSave = req.body;

  if (!planToSave || !planToSave.id) {
    return res.status(400).json({ message: 'Invalid plan data' });
  }

  const alreadyExists = savedPlans.some((item) => item.id === planToSave.id);
  if (alreadyExists) {
    return res.status(400).json({ message: 'Plan is already saved' });
  }

  savedPlans.push(planToSave);
  res.status(201).json(planToSave);
});

app.delete('/api/plans/saved/:id', (req, res) => {
  const planId = Number(req.params.id);
  const initialLength = savedPlans.length;

  savedPlans = savedPlans.filter((plan) => plan.id !== planId);

  if (savedPlans.length === initialLength) {
    return res.status(404).json({ message: 'Saved plan not found' });
  }

  res.status(200).json({ message: 'Plan deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});