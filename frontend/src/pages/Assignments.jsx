import { useEffect,useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Assignments(){
 const {user,request}=useAuth();const [items,setItems]=useState([]);const [evaluators,setEvaluators]=useState([]);
 const [title,setTitle]=useState('');const [learnerName,setLearner]=useState('');const [description,setDescription]=useState('');const [evaluatorId,setEvaluator]=useState('');const [dueDate,setDue]=useState('');
 const [error,setError]=useState('');const [success,setSuccess]=useState('');const [search,setSearch]=useState('');
 async function load(){const data=await request('/assignments');setItems(data.assignments);}
 useEffect(()=>{load().catch(e=>setError(e.message));if(user.role==='ADMIN')request('/assignments/evaluators').then(d=>setEvaluators(d.evaluators)).catch(e=>setError(e.message));},[]);
 async function create(e){e.preventDefault();setError('');setSuccess('');try{await request('/assignments',{method:'POST',body:JSON.stringify({title,learnerName,description,evaluatorId,dueDate})});setTitle('');setLearner('');setDescription('');setEvaluator('');setDue('');setSuccess('Assignment created.');await load();}catch(err){setError(err.message);}}
 const filteredItems=items.filter(a=>[a.title,a.learnerName,a.evaluator?.name].some(value=>String(value||'').toLowerCase().includes(search.toLowerCase())));\n return <><div className="heading"><div><p className="overline">WORK MANAGEMENT</p><h1>Assignments</h1><p className="muted">{user.role==='ADMIN'?'Create and assign evaluation work.':'Review submissions assigned to you.'}</p></div></div>{error&&<p className="error">{error}</p>}{success&&<p className="success">{success}</p>}
 {user.role==='ADMIN'&&<section className="panel"><h2>Create assignment</h2><form className="form grid-form" onSubmit={create}>
 <label>Assignment title<input value={title} onChange={e=>setTitle(e.target.value)} required/></label><label>Learner name<input value={learnerName} onChange={e=>setLearner(e.target.value)} required/></label>
 <label>Evaluator<select value={evaluatorId} onChange={e=>setEvaluator(e.target.value)} required><option value="">Choose evaluator</option>{evaluators.map(x=><option key={x._id} value={x._id}>{x.name} ({x.email})</option>)}</select></label>
 <label>Due date<input type="date" value={dueDate} onChange={e=>setDue(e.target.value)}/></label><label className="wide">Description<textarea rows="3" value={description} onChange={e=>setDescription(e.target.value)}/></label><div className="wide"><button>Create assignment</button></div></form></section>}
 <section className="panel"><h2>Assignment records</h2><label>Search assignments<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search title, learner, or evaluator"/></label>{items.length===0?<p className="empty">No assignments found.</p>:filteredItems.length===0?<p className="empty">No matching assignments.</p>:<div className="table-wrap"><table><thead><tr><th>Submission</th><th>Learner</th>{user.role==='ADMIN'&&<th>Evaluator</th>}<th>Due date</th><th>Status</th></tr></thead><tbody>{filteredItems.map(a=><tr key={a._id}><td><b>{a.title}</b><small>{a.description}</small></td><td>{a.learnerName}</td>{user.role==='ADMIN'&&<td>{a.evaluator?.name}</td>}<td>{a.dueDate?new Date(a.dueDate).toLocaleDateString():'—'}</td><td>{a.status}</td></tr>)}</tbody></table></div>}</section></>;
}
