import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function AuthFrame({ title, subtitle, children }) {
  return <div className="auth"><section className="auth-art"><div className="brand light"><span className="brand-icon">E</span><span>EvalFlow<small>INTERNAL EVALUATIONS</small></span></div><div><p className="overline">FSD-35 · FULL STACK DEVELOPMENT</p><h1>Fair reviews.<br/>Clear outcomes.</h1><p>A simple workspace for assignment management and reliable evaluation records.</p></div><small>INTERNAL EVALUATION MANAGEMENT SYSTEM</small></section><section className="auth-side"><div className="auth-card"><p className="overline">WELCOME TO EVALFLOW</p><h2>{title}</h2><p className="muted">{subtitle}</p>{children}</div></section></div>;
}

export function Login() {
  const { user, login } = useAuth(); const navigate = useNavigate();
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
  if(user) return <Navigate to="/dashboard" replace />;
  async function submit(e){e.preventDefault();setError('');setBusy(true);try{await login(email.trim(),password);navigate('/dashboard');}catch(err){setError(err.message);}finally{setBusy(false);}}
  return <AuthFrame title="Welcome back" subtitle="Sign in to continue to your workspace."><form onSubmit={submit} className="form">
    <label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label>
    <label>Password<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Your password"/></label>
    {error&&<p className="error">{error}</p>}<button disabled={busy}>{busy?'Signing in…':'Sign in →'}</button>
  </form><p className="switch">New evaluator? <Link to="/register">Create an account</Link></p><p className="hint">Admin accounts are created by the secure setup script.</p></AuthFrame>;
}

export function Register() {
  const { user, register } = useAuth(); const navigate=useNavigate();
  const [name,setName]=useState('');const [email,setEmail]=useState('');const [password,setPassword]=useState('');
  const [error,setError]=useState('');const [busy,setBusy]=useState(false);
  if(user)return <Navigate to="/dashboard" replace />;
  async function submit(e){e.preventDefault();setError('');setBusy(true);try{await register(name.trim(),email.trim(),password);navigate('/dashboard');}catch(err){setError(err.message);}finally{setBusy(false);}}
  return <AuthFrame title="Create evaluator account" subtitle="Register to receive and evaluate assignments."><form onSubmit={submit} className="form">
    <label>Full name<input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} required/></label>
    <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
    <label>Password<input type="password" autoComplete="new-password" minLength="8" value={password} onChange={e=>setPassword(e.target.value)} required/></label>
    {error&&<p className="error">{error}</p>}<button disabled={busy}>{busy?'Creating…':'Register →'}</button>
  </form><p className="switch">Already registered? <Link to="/login">Sign in</Link></p><p className="hint">Public registration creates evaluator accounts only.</p></AuthFrame>;
}
