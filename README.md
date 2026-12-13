# Weekend Planner - Full-Stack Web Application

A modern, responsive web application that generates personalized weekend activity plans based on the user's current mood and budget, with full CRUD support for saving favorite itineraries.

## Tech Stack & Architecture

- **Frontend:** React (ES6+), Redux Toolkit (centralized state management & `createAsyncThunk` for async API calls)
- **Styling:** Bootstrap 5 & Modular SASS (variables, mixins, nesting, responsive mobile-first design)
- **Backend:** Node.js & Express.js RESTful API
- **Testing & Code Quality:** Vitest, React Testing Library, Oxlint
- **CI/CD:** Automated GitHub Actions pipeline (linting, unit/component tests, and production build verification on every push)

## Project Structure

```text
weekend-planner/
├── .github/workflows/ci.yml   # Continuous Integration pipeline
├── client/                    # React + Redux + SASS frontend
│   ├── src/
│   │   ├── store/             # Redux slices & async thunks
│   │   ├── styles/            # Modular SASS architecture
│   │   ├── tests/             # Unit & component tests
│   │   └── App.jsx
└── server/                    # Node.js + Express REST API
    ├── plansData.js           # Activity dataset
    └── server.js              # RESTful endpoints
```

## REST API Endpoints

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/plans?mood={mood}&budget={budget}` | Returns a random plan matching selected filters | `200 OK`, `404 Not Found` |
| `GET` | `/api/plans/saved` | Retrieves all saved weekend plans | `200 OK` |
| `POST` | `/api/plans/saved` | Saves a selected plan to favorites | `201 Created`, `400 Bad Request` |
| `DELETE` | `/api/plans/saved/:id` | Removes a saved plan by its ID | `200 OK`, `404 Not Found` |

## Installation & Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/ulamelnyk/weekend-planner.git
cd weekend-planner
```

### 2. Start the Backend Server (Node.js)
```bash
cd server
npm install
npm start
```
The REST API server will start on `http://localhost:5001`.

### 3. Start the Frontend Client (React)
Open a second terminal window from the root folder:
```bash
cd client
npm install
npm run dev
```
The web application will be available at `http://localhost:5173`.

### 4. Run Automated Tests
```bash
cd client
npm test
```
