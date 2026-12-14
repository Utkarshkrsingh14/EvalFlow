import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard(){
  const {user,request}=useAuth();const [assignments,setAssignments]=useState([]);const [evaluations,setEvaluations]=useState([]);const [error,setError]=useState('');
  useEffect(()=>{Promise.all([request('/assignments'),request('/evaluations')]).then(([a,e])=>{setAssignments(a.assignments);setEvaluations(e.evaluations);}).catch(err=>setError(err.message));},[]);
  const pending=assignments.filter(a=>!evaluations.some(e=>String(e.assignment?._id)===String(a._id))).length;
  return <><div className="heading"><div><p className="overline">OVERVIEW</p><h1>Hello, {user?.name?.split(' ')[0]}</h1><p className="muted">Here is your {user?.role === 'ADMIN' ? 'administrator' : 'evaluator'} workspace.</p></div></div>{error&&<p className="error">{error}</p>}
    <div className="stats"><article><small>Total assignments</small><strong>{assignments.length}</strong></article><article><small>Pending assignments</small><strong>{pending}</strong></article><article><small>Submitted evaluations</small><strong>{evaluations.length}</strong></article></div>
    <section className="panel"><div className="panel-title"><div><h2>Recent assignments</h2><p className="muted">Assignments in your workspace</p></div><Link to="/assignments">View all →</Link></div>
      {assignments.length===0?<p className="empty">No assignments yet.</p>:<div className="rows">{assignments.slice(0,6).map(a=><div className="row" key={a._id}><div><b>{a.title}</b><small>{a.learnerName} · {a.evaluator?.name||'Evaluator'}</small></div><span className="tag">{evaluations.some(e=>String(e.assignment?._id)===String(a._id))?'Evaluated':'Pending'}</span></div>)}</div>}
    </section></>;
}
