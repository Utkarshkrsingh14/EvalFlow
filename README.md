# Internal Evaluation Management System (FSD-35)

A beginner-friendly full-stack application for managing evaluation assignments and final evaluation records.

## Stack
- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- Database: MongoDB Atlas + Mongoose
- Authentication: JWT + bcrypt
- Deployment: frontend and backend as separate Vercel projects

## Roles and permissions
- `EVALUATOR`: register, log in, view assigned submissions, submit one score (0–100) and comments per assignment, view own evaluations.
- `ADMIN`: log in, create assignments, assign evaluators, view all assignments and all evaluations.
- Public registration always creates an `EVALUATOR`. Admin accounts are created with the secure seed script, not public registration.

## Project structure
```text
evaluation-management-system/
├── frontend/                 # React user interface
├── backend/                  # Express REST API and MongoDB models
├── .gitignore
└── README.md
```

## Run locally
Requirements: Node.js 18+ and a MongoDB Atlas connection string (or local MongoDB).

1. Configure backend:
   ```bash
   cd backend
   cp .env.example .env
   ```
   Edit `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
2. Install and start backend:
   ```bash
   npm install
   npm run dev
   ```
   API runs at `http://localhost:5000`; health check: `/api/health`.
3. In another terminal, configure frontend:
   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
   Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## Create the first administrator
With the backend `.env` configured and MongoDB reachable:
```bash
cd backend
npm run create-admin
```
Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `backend/.env` before running. The script refuses to overwrite an existing account.

## API endpoints
All endpoints except registration, login, and health require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API health |
| POST | `/api/auth/register` | Public | Register evaluator |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Logged-in | Current account |
| GET | `/api/users/evaluators` | ADMIN | List evaluators |
| GET | `/api/assignments` | ADMIN, EVALUATOR | Admin sees all; evaluator sees assigned |
| POST | `/api/assignments` | ADMIN | Create and assign work |
| GET | `/api/evaluations` | ADMIN, EVALUATOR | Admin sees all; evaluator sees own |
| POST | `/api/evaluations` | EVALUATOR | Submit a final evaluation |

## Database collections
- `users`: name, normalized email, password hash, role.
- `assignments`: title, learner name, description, evaluator reference, due date, status.
- `evaluations`: unique assignment reference, evaluator reference, score, remarks, submitted date.

## Finality rule
The API only exposes evaluation creation and reading; there are no update or delete endpoints. The evaluation's assignment reference has a unique database index, so an assignment cannot receive a second evaluation. Evaluation fields are immutable in the Mongoose schema. The UI also warns before submission, but enforcement is on the server/database—not only in the UI.

## Deploy on Vercel
Deploy backend and frontend as two Vercel projects from the same GitHub repository.

### Backend project
- Root Directory: `backend`
- Framework preset: Other
- Build command: leave blank
- Output directory: leave blank
- Add environment variables: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`
- Deploy. Verify `https://YOUR-BACKEND.vercel.app/api/health`.

### Frontend project
- Root Directory: `frontend`
- Framework preset: Vite
- Add `VITE_API_URL=https://YOUR-BACKEND.vercel.app/api`
- Deploy. Set the backend `CLIENT_ORIGIN` to the frontend domain and redeploy backend.

Do not commit `.env` files. Use Vercel project environment variables for production secrets.

## GitHub feature branch / PR plan
Create one feature branch and one PR into `main` for each:
1. `feature/project-setup` — separate frontend and backend scaffold.
2. `feature/authentication` — evaluator registration, login, JWT and protected routes.
3. `feature/dashboard` — role-based dashboard and navigation.
4. `feature/assignments` — admin assignment creation and evaluator assignment view.
5. `feature/evaluation` — evaluator score and comment submission with finality enforcement.
6. `feature/evaluation-history` — dynamic evaluation history and admin overview.

Create and merge PRs in order so each next feature branch is based on the updated `main`. A branch/PR workflow cannot be published to your GitHub account from this ZIP; you must connect your own GitHub repository and push the branches.
