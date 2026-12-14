import { useEffect,useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Evaluations(){
 const {user,request}=useAuth();const [items,setItems]=useState([]);const [error,setError]=useState('');const [search,setSearch]=useState('');
 useEffect(()=>{request('/evaluations').then(d=>setItems(d.evaluations)).catch(e=>setError(e.message));},[]);
 const filteredItems=items.filter(e=>[e.assignment?.title,e.assignment?.learnerName,e.evaluator?.name,e.remarks].some(value=>String(value||'').toLowerCase().includes(search.toLowerCase())));\n return <><div className="heading"><div><p className="overline">FINAL RECORDS</p><h1>{user.role==='ADMIN'?'All evaluations':'My evaluations'}</h1><p className="muted">Submitted evaluation records are read-only.</p></div></div>{error&&<p className="error">{error}</p>}
 <section className="panel"><h2>Evaluation overview</h2><label>Search history<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search assignment, learner, evaluator, or comments"/></label>{items.length===0?<p className="empty">No evaluations submitted yet.</p>:filteredItems.length===0?<p className="empty">No matching evaluations.</p>:<div className="table-wrap"><table><thead><tr><th>Assignment</th><th>Learner</th>{user.role==='ADMIN'&&<th>Evaluator</th>}<th>Score</th><th>Comments</th><th>Submitted</th></tr></thead><tbody>{filteredItems.map(e=><tr key={e._id}><td>{e.assignment?.title||'Assignment'}</td><td>{e.assignment?.learnerName||'—'}</td>{user.role==='ADMIN'&&<td>{e.evaluator?.name||'—'}</td>}<td><b>{e.score}/100</b></td><td>{e.remarks}</td><td>{new Date(e.submittedAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}</section>
 <p className="hint">Finality is enforced by the API and unique database index. No edit or delete API is provided.</p></>;
}
