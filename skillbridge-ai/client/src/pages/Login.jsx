import React, { useState } from 'react';
import { api } from '../lib/api.js';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const { data } = await api.post('/auth/login', { email, name });
    onLogin(data.user, data.token);
  };

  return (
    <div style={{ display:'grid', placeItems:'center', minHeight:'100vh', fontFamily:'system-ui' }}>
      <form onSubmit={submit} style={{ padding:24, border:'1px solid #ddd', borderRadius:12, width:340 }}>
        <h1>SkillBridge AI</h1>
        <p style={{ color:'#666' }}>Hackathon login (email only)</p>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} required style={{ width:'100%', padding:8, marginBottom:12 }} />
        <label>Name (optional)</label>
        <input value={name} onChange={e=>setName(e.target.value)} style={{ width:'100%', padding:8, marginBottom:12 }} />
        <button type="submit" style={{ width:'100%', padding:10 }}>Login</button>
      </form>
    </div>
  );
}
