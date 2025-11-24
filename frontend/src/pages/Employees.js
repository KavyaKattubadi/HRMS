import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Employees(){
  const [employees,setEmployees]=useState([]);
  const [form,setForm]=useState({ first_name:'', last_name:'', email:'', phone:'' });

  const load = async ()=>{ const res = await api.get('/employees'); setEmployees(res.data); };
  useEffect(()=>{ load() },[]);

  const create = async (e)=>{ e.preventDefault(); await api.post('/employees', form); setForm({ first_name:'', last_name:'', email:'', phone:'' }); load(); };

  return (<div>
    <h2>Employees</h2>
    <form onSubmit={create}>
      <input value={form.first_name} onChange={e=>setForm({...form, first_name:e.target.value})} placeholder="First name"/>
      <input value={form.last_name} onChange={e=>setForm({...form, last_name:e.target.value})} placeholder="Last name"/>
      <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email"/>
      <input value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} placeholder="Phone"/>
      <button>Add Employee</button>
    </form>
    <ul>
      {employees.map(emp=> (<li key={emp.id}>{emp.first_name} {emp.last_name} - {emp.email}</li>))}
    </ul>
  </div>);
}