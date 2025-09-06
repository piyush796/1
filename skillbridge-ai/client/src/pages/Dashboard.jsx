import React, { useEffect, useState } from 'react';
import SkillForm from '../components/SkillForm.jsx';
import CareerRecommendations from '../components/CareerRecommendations.jsx';
import SkillGaps from '../components/SkillGaps.jsx';
import JobMarketInsights from '../components/JobMarketInsights.jsx';
import { api } from '../lib/api.js';

export default function Dashboard({ user, token }) {
  const [latest, setLatest] = useState(null);

  const fetchLatest = async () => {
    const { data } = await api.get('/insights/latest', { headers: { Authorization: `Bearer ${token}` } });
    setLatest(data);
  };

  useEffect(() => { fetchLatest(); }, []);

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h2>Welcome, {user.name || user.email}</h2>
      <SkillForm token={token} onDone={fetchLatest} />
      {latest && (
        <>
          <CareerRecommendations data={latest.recommendations} />
          <SkillGaps gaps={latest.recommendations?.skillGaps || []} />
          <JobMarketInsights jobs={latest.jobs?.adzuna || []} hist={latest.jobs?.histograms || []} />
        </>
      )}
    </div>
  );
}
