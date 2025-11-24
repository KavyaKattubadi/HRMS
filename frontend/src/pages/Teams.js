import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Teams(){
  const [teams,setTeams]=useState([]);
  const [name,setName]=useState(''); const [desc,setDesc]=useState('');

  const load=async()=>{ const res = await api.get('/teams'); setTeams(res.data); };
  useEffect(()=>{ load() },[]);

  const create=async(e)=>{ e.preventDefault(); await api.post('/teams', { name, description: desc }); setName(''); setDesc(''); load(); };

  return (<div><h2>Teams</h2><form onSubmit={create}><input value={name} onChange={e=>setName(e.target.value)} placeholder="Team name"/><input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description"/><button>Create Team</button></form><ul>{teams.map(t=>(<li key={t.id}>{t.name} ({t.Employees ? t.Employees.length : 0})</li>))}</ul></div>);
}