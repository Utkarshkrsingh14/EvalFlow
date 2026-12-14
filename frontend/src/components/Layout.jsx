import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon">E</span><span>EvalFlow<small>INTERNAL EVALUATIONS</small></span></div>
      <div className="profile"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div><b>{user?.name}</b><small>{user?.role}</small></div></div>
      <nav>
        <NavLink to="/dashboard">▦ <span>Dashboard</span></NavLink>
        <NavLink to="/assignments">▤ <span>Assignments</span></NavLink>
        {user?.role === 'EVALUATOR' && <NavLink to="/submit">✎ <span>Submit evaluation</span></NavLink>}
        <NavLink to="/evaluations">✓ <span>Evaluation records</span></NavLink>
      </nav>
      <button className="logout" onClick={() => { logout(); navigate('/login'); }}>↪ Sign out</button>
    </aside>
    <main className="main"><header className="topbar"><b>Internal Evaluation Management System</b><span>{user?.role}</span></header><div className="content"><Outlet /></div></main>
  </div>;
}
