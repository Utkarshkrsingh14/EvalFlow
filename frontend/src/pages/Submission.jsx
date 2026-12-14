import { useEffect,useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Submission(){
 const {request}=useAuth();const [items,setItems]=useState([]);const [selected,setSelected]=useState('');const [score,setScore]=useState('');const [remarks,setRemarks]=useState('');
 const [error,setError]=useState('');const [success,setSuccess]=useState('');const [busy,setBusy]=useState(false);
 useEffect(()=>{request('/assignments').then(d=>setItems(d.assignments.filter(a=>a.status==='PENDING'))).catch(e=>setError(e.message));},[]);
 async function submit(e){e.preventDefault();const numericScore=Number(score);if(!Number.isInteger(numericScore)||numericScore<0||numericScore>100){setError('Enter a whole-number score from 0 to 100.');return;}if(!remarks.trim()){setError('Please add constructive comments before submitting.');return;}if(!window.confirm('Submit this evaluation? It cannot be changed afterwards.'))return;setBusy(true);setError('');setSuccess('');try{await request('/evaluations',{method:'POST',body:JSON.stringify({assignmentId:selected,score:numericScore,remarks:remarks.trim()})});setSuccess('Evaluation submitted and finalized.');setItems(current=>current.filter(a=>a._id!==selected));setSelected('');setScore('');setRemarks('');}catch(err){setError(err.message);}finally{setBusy(false);}}
 const current=items.find(a=>a._id===selected);
 return <><div className="heading"><div><p className="overline">EVALUATOR WORKSPACE</p><h1>Submit evaluation</h1><p className="muted">Enter a score and constructive comments.</p></div></div>{error&&<p className="error">{error}</p>}{success&&<p className="success">{success}</p>}
 <section className="panel narrow"><h2>Evaluation form</h2>{items.length===0?<p className="empty">No pending assignments.</p>:<form className="form" onSubmit={submit}>
 <label>Assigned submission<select value={selected} onChange={e=>setSelected(e.target.value)} required><option value="">Choose assignment</option>{items.map(a=><option key={a._id} value={a._id}>{a.title} — {a.learnerName}</option>)}</select></label>
 {current&&<div className="info"><b>{current.title}</b><p>{current.description||'No extra instructions.'}</p><small>Learner: {current.learnerName}</small></div>}
 <label>Score (0–100)<input type="number" min="0" max="100" step="1" value={score} onChange={e=>setScore(e.target.value)} required/></label>
 <label>Comments<textarea rows="5" value={remarks} onChange={e=>setRemarks(e.target.value)} required/></label>
 <div className="warning"><b>Final submission</b><p>Scores and comments cannot be modified after submission. Each assignment can be evaluated once.</p></div>
 <button disabled={busy}>{busy?'Submitting…':'Submit final evaluation'}</button></form>}</section></>;
}
