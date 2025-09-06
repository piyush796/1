import React, { useState } from 'react';
import { api } from '../lib/api.js';

export default function SkillForm({ token, onDone }) {
  const [skills, setSkills] = useState('python, react, sql');
  const [interests, setInterests] = useState('data science, fintech');
  const [location, setLocation] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const body = {
      skills: skills.split(',').map(s=>s.trim()).filter(Boolean),
      interests: interests.split(',').map(s=>s.trim()).filter(Boolean),
      location
    };
    await api.post('/assessment', body, { headers: { Authorization: `Bearer ${token}` } });
    onDone?.();
  };

  return (
    <form onSubmit={submit} style={{ display:'grid', gap:8, maxWidth:800, margin:'16px 0' }}>
      <h3>Skill Assessment</h3>
      <input value={skills} onChange={e=>setSkills(e.target.value)} placeholder="Your skills (comma separated)" />
      <input value={interests} onChange={e=>setInterests(e.target.value)} placeholder="Your interests (comma separated)" />
      <input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Location (optional e.g., London)" />
      <button type="submit" style={{ width:160, padding:8 }}>Analyze</button>
    </form>
  );
}
