
EvalFlow – Internal Evaluation Management SystemEvalFlow is a web-based Internal Evaluation Management System that helps administrators manage assignments and evaluators submit and track student evaluations through a centralized platform.1. Project OverviewEvalFlow is designed to simplify and organize the internal evaluation process.Live LinksFrontend (Vercel): https://eval-flow-h5glibrft-utkarshkrsingh14.vercel.app/Backend (Render): https://evalflow-2vnw.onrender.comBackend API Health Check (Vercel): https://evalflow-backend.vercel.app/api/healthGitHub Repository: https://github.com/Utkarshkrsingh14/Internal-Evaluation-Management-SystemIt provides two types of users:Admin: Creates assignments, assigns evaluators, and monitors evaluations.Evaluator: Views assigned submissions, submits scores, and checks evaluation history.The system uses a React frontend, Node.js backend, and MongoDB Atlas database.2. Technology StackFrontend: React.js, Vite, React Router, HTML, CSS, JavaScriptBackend: Node.js, Express.js, REST API, MongooseDatabase: MongoDB AtlasAuthentication & Security: JWT (JSON Web Token), bcrypt password hashing, Role-based access controlDeployment: Vercel (Frontend), Vercel / Render (Backend), MongoDB Atlas (Database)3. User Roles and PermissionsAdminLogin to the systemCreate new assignmentsAssign evaluators to assignmentsView all assignmentsView all submitted evaluationsMonitor evaluation progressEvaluatorRegister an accountLogin to the systemView assigned submissionsSubmit an evaluation score between 0 and 100Add evaluation commentsView their own evaluation historyNote: Public registration automatically creates an EVALUATOR account. Admin accounts are created using the secure admin seed script.4. Project Folder StructureEvalFlow/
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
5. Database SchemaEvalFlow uses MongoDB Atlas with Mongoose.Users CollectionStores administrator and evaluator information.FieldDescriptionnameUser's nameemailUnique user emailpasswordHashed passwordroleADMIN or EVALUATORAssignments CollectionStores assignment information.FieldDescriptiontitleAssignment titlelearnerNameStudent namedescriptionAssignment descriptionevaluatorAssigned evaluator referencedueDateAssignment deadlinestatusAssignment statusEvaluations CollectionStores submitted evaluation records.FieldDescriptionassignmentReference to assignmentevaluatorReference to evaluatorscoreEvaluation score (0–100)remarksEvaluation commentssubmittedAtEvaluation submission dateEvaluation RulesAn evaluator can submit one evaluation per assignment.Evaluation scores must be between 0 and 100.A unique assignment reference prevents duplicate evaluations.Evaluation records are final after submission.The API does not provide evaluation update or delete endpoints.6. API EndpointsBase URL: http://localhost:5000/apiHealth CheckMethodEndpointAccessGET/healthPublicAuthentication APIsMethodEndpointAccessPOST/auth/registerPublicPOST/auth/loginPublicGET/auth/meLogged-in usersUser APIsMethodEndpointAccessGET/users/evaluatorsADMINAssignment APIsMethodEndpointAccessGET/assignmentsADMIN / EVALUATORPOST/assignmentsADMINEvaluation APIsMethodEndpointAccessGET/evaluationsADMIN / EVALUATORPOST/evaluationsEVALUATORAuthentication HeaderProtected API routes require a JWT token:Authorization: Bearer <JWT_TOKEN>
7. Installation and Local SetupPrerequisitesNode.js & npmGitMongoDB Atlas accountVS CodeStep 1: Clone the Repositorygit clone https://github.com/Utkarshkrsingh14/Internal-Evaluation-Management-System.git
cd Internal-Evaluation-Management-System
Step 2: Backend Setupcd backend
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
npm install
Configure the .env file with your actual MongoDB Atlas connection string and JWT settings:PORT=5000
MONGODB_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
JWT_SECRET=YOUR_PRIVATE_JWT_SECRET
JWT_EXPIRES_IN=1d
Warning: Do not upload your .env file or expose database passwords and JWT secrets on GitHub.Start the backend:npm run dev
Backend runs at: http://localhost:5000Health check: http://localhost:5000/api/healthStep 3: Create Admin AccountAdd these variables to backend/.env:ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=YOUR_SECURE_ADMIN_PASSWORD
Run the seed script:npm run create-admin
Step 4: Frontend SetupOpen a new terminal:cd frontend
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
npm install
Configure the frontend API URL in .env:VITE_API_URL=http://localhost:5000/api
Start the frontend:npm run dev
The frontend usually runs at http://localhost:5173.8. Deployment on VercelEvalFlow uses separate Vercel projects for its frontend and backend.Backend DeploymentImport the GitHub repository into Vercel.Set the Root Directory to backend.Select the appropriate framework setting for the Node.js backend.Add the required environment variables:MONGODB_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
JWT_SECRET=YOUR_PRIVATE_JWT_SECRET
JWT_EXPIRES_IN=1d
CLIENT_ORIGIN=YOUR_FRONTEND_VERCEL_URL
Deploy the backend.Verify the backend health endpoint.Frontend DeploymentCreate a separate Vercel project.Import the same GitHub repository.Set the Root Directory to frontend.Select Vite as the framework.Add the frontend environment variable:VITE_API_URL=https://evalflow-backend.vercel.app/api
Deploy the frontend.Important: After changing environment variables, redeploy the relevant Vercel project.9. Live Deployment Links & VerificationLive Frontend (Vercel): https://eval-flow-h5glibrft-utkarshkrsingh14.vercel.app/Live Backend (Render): https://evalflow-2vnw.onrender.comBackend API Health Check (Vercel): https://evalflow-backend.vercel.app/api/healthBackend Database Connection (MongoDB Atlas)Requirements:MongoDB Atlas cluster must be active.Backend must use the correct MongoDB connection string.Database credentials must be configured securely.MONGODB_URI must be added to Production Environment Variables.The health-check endpoint must confirm successful database connectivity.Expected successful health-check response (depends on implementation):{
  "message": "Database connected successfully"
}
Deployment Verification Checklist[x] Frontend deployment is accessible.[x] Backend deployment is accessible.[ ] Backend is connected to MongoDB Atlas.[ ] API health check confirms database connectivity.[ ] Frontend successfully communicates with backend APIs.Important: The backend deployment is available, but its health endpoint has previously returned Database connection unavailable. The MongoDB connection must be fixed and verified before marking the database connection requirement as completed.10. Git BranchesChanges are developed on feature branches and merged into main using GitHub Pull Requests.BranchFeaturefeature/project-setupInitial project setupfeature/authenticationLogin and registrationfeature/dashboardDashboard functionalityfeature/assignmentsAssignment managementfeature/evaluationEvaluation submissionfeature/evaluation-historyEvaluation history11. Security FeaturesPasswords are stored using bcrypt hashing.JWT-based authentication is used.Role-based authorization protects restricted APIs.Environment variables store sensitive configuration.Duplicate evaluation submissions are prevented.Evaluation records are final after submission.12. Future EnhancementsEmail notifications for new assignmentsPDF evaluation reportsAdvanced analytics dashboardAssignment deadline remindersExport evaluation results to ExcelImproved reporting and filtering13. ConclusionEvalFlow provides a centralized platform for managing internal assignments and evaluations. It simplifies assignment distribution, evaluator management, score submission, and evaluation tracking using React, Node.js, Express, MongoDB Atlas, JWT authentication, and Vercel deployment.
