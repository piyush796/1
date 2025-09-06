import React, { useState, useEffect } from 'react';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import { api } from './lib/api.js';

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
  }, [token]);

  if (!user) {
    return <Login onLogin={(u, t) => { setUser(u); setToken(t); }} />;
  }

  return <Dashboard user={user} token={token} />;
}
