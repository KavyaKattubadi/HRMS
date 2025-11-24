import React, { useState } from 'react';
import api from '../services/api';

export default function Login({ onLogin, onRegister }){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const submit=async(e)=>{ e.preventDefault(); try{ const res = await api.post('/auth/login',{ email, password }); onLogin(res.data.token); }catch(err){ alert('Login failed'); } };
  return (<div><h2>Login</h2><form onSubmit={submit}><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email"/><input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" type="password"/><button>Login</button></form><button onClick={onRegister}>Register Organisation</button></div>);
}