import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Layout from './components/Layout.jsx';
import { Login, Register } from './pages/AuthPages.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Assignments from './pages/Assignments.jsx';
import Submission from './pages/Submission.jsx';
import Evaluations from './pages/Evaluations.jsx';

function Home() {
  const { user } = useAuth();
  return <Navigate to={user?.role === 'EVALUATOR' ? '/submit' : '/dashboard'} replace />;
}
export default function App() {
  return <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route element={<ProtectedRoute />}>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/evaluations" element={<Evaluations />} />
        <Route element={<ProtectedRoute roles={['EVALUATOR']} />}>
          <Route path="/submit" element={<Submission />} />
        </Route>
      </Route>
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
