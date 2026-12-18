
# EvalFlow – Internal Evaluation Management System

EvalFlow is a web-based Internal Evaluation Management System that helps administrators manage assignments and evaluators submit and track student evaluations through a centralized platform.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [User Roles and Permissions](#3-user-roles-and-permissions)
4. [Project Folder Structure](#4-project-folder-structure)
5. [Database Schema](#5-database-schema)
6. [API Endpoints](#6-api-endpoints)
7. [Installation and Local Setup](#7-installation-and-local-setup)
8. [Deployment](#8-deployment)
9. [Live Deployment Links & Verification](#9-live-deployment-links--verification)
10. [Git Branches](#10-git-branches)
11. [Security Features](#11-security-features)
12. [Future Enhancements](#12-future-enhancements)
13. [Conclusion](#13-conclusion)

---

## 1. Project Overview

EvalFlow is designed to simplify and organize the internal evaluation process. It provides two types of users:

- **Admin:** Creates assignments, assigns evaluators, and monitors evaluations.
- **Evaluator:** Views assigned submissions, submits scores, and checks evaluation history.

The system uses a **React** frontend, a **Node.js** backend, and a **MongoDB Atlas** database.

### Live Links

| Service | URL |
|---|---|
| Frontend (Vercel) | https://eval-flow-h5glibrft-utkarshkrsingh14.vercel.app/ |
| Backend (Render) | https://evalflow-2vnw.onrender.com |
| Backend Health Check (Vercel) | https://evalflow-backend.vercel.app/api/health |
| GitHub Repository | https://github.com/Utkarshkrsingh14/Internal-Evaluation-Management-System |

---

## 2. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, React Router, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js, REST API, Mongoose |
| Database | MongoDB Atlas |
| Authentication & Security | JWT (JSON Web Token), bcrypt password hashing, Role-based access control |
| Deployment | Vercel (Frontend), Vercel / Render (Backend), MongoDB Atlas (Database) |

---

## 3. User Roles and Permissions

### Admin
- Login to the system
- Create new assignments
- Assign evaluators to assignments
- View all assignments
- View all submitted evaluations
- Monitor evaluation progress

### Evaluator
- Register an account
- Login to the system
- View assigned submissions
- Submit an evaluation score between 0 and 100
- Add evaluation comments
- View their own evaluation history

> **Note:** Public registration automatically creates an `EVALUATOR` account. Admin accounts are created using the secure admin seed script.

---

## 4. Project Folder Structure

```
EvalFlow/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## 5. Database Schema

EvalFlow uses MongoDB Atlas with Mongoose.

### Users Collection
Stores administrator and evaluator information.

| Field | Description |
|---|---|
| `name` | User's name |
| `email` | Unique user email |
| `password` | Hashed password |
| `role` | `ADMIN` or `EVALUATOR` |

### Assignments Collection
Stores assignment information.

| Field | Description |
|---|---|
| `title` | Assignment title |
| `learnerName` | Student name |
| `description` | Assignment description |
| `evaluator` | Assigned evaluator reference |
| `dueDate` | Assignment deadline |
| `status` | Assignment status |

### Evaluations Collection
Stores submitted evaluation records.

| Field | Description |
|---|---|
| `assignment` | Reference to assignment |
| `evaluator` | Reference to evaluator |
| `score` | Evaluation score (0–100) |
| `remarks` | Evaluation comments |
| `submittedAt` | Evaluation submission date |

### Evaluation Rules
- An evaluator can submit **one evaluation per assignment**.
- Evaluation scores must be between **0 and 100**.
- A unique assignment reference prevents duplicate evaluations.
- Evaluation records are **final** after submission.
- The API does not provide evaluation update or delete endpoints.

---

## 6. API Endpoints

**Base URL:** `http://localhost:5000/api`

### Health Check

| Method | Endpoint | Access |
|---|---|---|
| GET | `/health` | Public |

### Authentication APIs

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| GET | `/auth/me` | Logged-in users |

### User APIs

| Method | Endpoint | Access |
|---|---|---|
| GET | `/users/evaluators` | ADMIN |

### Assignment APIs

| Method | Endpoint | Access |
|---|---|---|
| GET | `/assignments` | ADMIN / EVALUATOR |
| POST | `/assignments` | ADMIN |

### Evaluation APIs

| Method | Endpoint | Access |
|---|---|---|
| GET | `/evaluations` | ADMIN / EVALUATOR |
| POST | `/evaluations` | EVALUATOR |

### Authentication Header

Protected API routes require a JWT token:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## 7. Installation and Local Setup

### Prerequisites
- Node.js & npm
- Git
- MongoDB Atlas account
- VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Utkarshkrsingh14/Internal-Evaluation-Management-System.git
cd Internal-Evaluation-Management-System
```

### Step 2: Backend Setup

```bash
cd backend
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
npm install
```

Configure the `.env` file with your actual MongoDB Atlas connection string and JWT settings:

```env
PORT=5000
MONGODB_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
JWT_SECRET=YOUR_PRIVATE_JWT_SECRET
JWT_EXPIRES_IN=1d
```

> **Warning:** Do not upload your `.env` file or expose database passwords and JWT secrets on GitHub.

Start the backend:

```bash
npm run dev
```

- Backend runs at: `http://localhost:5000`
- Health check: `http://localhost:5000/api/health`

### Step 3: Create Admin Account

Add these variables to `backend/.env`:

```env
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=YOUR_SECURE_ADMIN_PASSWORD
```

Run the seed script:

```bash
npm run create-admin
```

### Step 4: Frontend Setup

Open a new terminal:

```bash
cd frontend
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
npm install
```

Configure the frontend API URL in `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend usually runs at `http://localhost:5173`.

---

## 8. Deployment

EvalFlow uses separate Vercel projects for its frontend and backend.

### Backend Deployment

1. Import the GitHub repository into Vercel.
2. Set the **Root Directory** to `backend`.
3. Select the appropriate framework setting for the Node.js backend.
4. Add the required environment variables:

   ```env
   MONGODB_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
   JWT_SECRET=YOUR_PRIVATE_JWT_SECRET
   JWT_EXPIRES_IN=1d
   CLIENT_ORIGIN=YOUR_FRONTEND_VERCEL_URL
   ```

5. Deploy the backend.
6. Verify the backend health endpoint.

### Frontend Deployment

1. Create a separate Vercel project.
2. Import the same GitHub repository.
3. Set the **Root Directory** to `frontend`.
4. Select **Vite** as the framework.
5. Add the frontend environment variable:

   ```env
   VITE_API_URL=https://evalflow-backend.vercel.app/api
   ```

6. Deploy the frontend.

> **Important:** After changing environment variables, redeploy the relevant Vercel project.

---

## 9. Live Deployment Links & Verification

- **Live Frontend (Vercel):** https://eval-flow-h5glibrft-utkarshkrsingh14.vercel.app/
- **Live Backend (Render):** https://evalflow-2vnw.onrender.com
- **Backend API Health Check (Vercel):** https://evalflow-backend.vercel.app/api/health

### Backend Database Connection (MongoDB Atlas)

Requirements:

- MongoDB Atlas cluster must be active.
- Backend must use the correct MongoDB connection string.
- Database credentials must be configured securely.
- `MONGODB_URI` must be added to Production Environment Variables.
- The health-check endpoint must confirm successful database connectivity.

Expected successful health-check response (depends on implementation):

```json
{
  "message": "Database connected successfully"
}
```

### Deployment Verification Checklist

- [x] Frontend deployment is accessible.
- [x] Backend deployment is accessible.
- [ ] Backend is connected to MongoDB Atlas.
- [ ] API health check confirms database connectivity.
- [ ] Frontend successfully communicates with backend APIs.

> **Important:** The backend deployment is available, but its health endpoint has previously returned `Database connection unavailable`. The MongoDB connection must be fixed and verified before marking the database connection requirement as completed.

---

## 10. Git Branches

Changes are developed on feature branches and merged into `main` using GitHub Pull Requests.

| Branch | Feature |
|---|---|
| `feature/project-setup` | Initial project setup |
| `feature/authentication` | Login and registration |
| `feature/dashboard` | Dashboard functionality |
| `feature/assignments` | Assignment management |
| `feature/evaluation` | Evaluation submission |
| `feature/evaluation-history` | Evaluation history |

---

## 11. Security Features

- Passwords are stored using bcrypt hashing.
- JWT-based authentication is used.
- Role-based authorization protects restricted APIs.
- Environment variables store sensitive configuration.
- Duplicate evaluation submissions are prevented.
- Evaluation records are final after submission.

---

## 12. Future Enhancements

- Email notifications for new assignments
- PDF evaluation reports
- Advanced analytics dashboard
- Assignment deadline reminders
- Export evaluation results to Excel
- Improved reporting and filtering

---

## 13. Conclusion

EvalFlow provides a centralized platform for managing internal assignments and evaluations. It simplifies assignment distribution, evaluator management, score submission, and evaluation tracking using React, Node.js, Express, MongoDB Atlas, JWT authentication, and Vercel deployment.
