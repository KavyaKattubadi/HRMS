import React, { useState } from 'react';
import api from '../services/api';
export default function Register({ onRegistered, onBack }){
  const [orgName,setOrgName]=useState(''); const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const submit=async(e)=>{ e.preventDefault(); try{ const res = await api.post('/auth/register',{ orgName, adminName: name, email, password }); onRegistered(res.data.token); }catch(err){ alert('Registration failed'); } };
  return (<div><h2>Register Organisation</h2><form onSubmit={submit}><input value={orgName} onChange={e=>setOrgName(e.target.value)} placeholder="Organisation name"/><input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email"/><input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" type="password"/><button>Register</button></form><button onClick={onBack}>Back to Login</button></div>);
}