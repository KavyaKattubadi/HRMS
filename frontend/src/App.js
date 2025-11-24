import React, { useState, useEffect } from 'react';
import api from './services/api';
import Login from './pages/Login';
import Register from './pages/Register';
import Employees from './pages/Employees';
import Teams from './pages/Teams';

function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState(token ? 'employees' : 'login');

  useEffect(()=>{ localStorage.setItem('token', token || '') }, [token]);

  if(!token){
    if(view === 'register') return <Register onRegistered={(t)=>{ setToken(t); setView('employees'); }} onBack={()=>setView('login')} />;
    return <Login onLogin={(t)=>{ setToken(t); setView('employees'); }} onRegister={()=>setView('register')} />;
  }

  return (
    <div className="app p-6">
      <header className="mb-4">
        <h1>HRMS Dashboard</h1>
        <div>
          <button onClick={()=>{ setToken(null); localStorage.removeItem('token'); }}>Logout</button>
        </div>
        <nav>
          <button onClick={()=>setView('employees')}>Employees</button>
          <button onClick={()=>setView('teams')}>Teams</button>
        </nav>
      </header>
      <main>
        {view === 'employees' && <Employees />}
        {view === 'teams' && <Teams />}
      </main>
    </div>
  );
}

export default App;