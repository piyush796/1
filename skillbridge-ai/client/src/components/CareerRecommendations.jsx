import React from 'react';

export default function CareerRecommendations({ data }) {
  if (!data) return null;
  return (
    <div style={{ border:'1px solid #eee', padding:16, borderRadius:12, marginTop:12 }}>
      <h3>Recommended Career Paths</h3>
      <ul>
        {data.topJobs?.map((j,i)=>(
          <li key={i}>{j.jobTitle} — openings: {j.openings}</li>
        ))}
      </ul>
      {data.canonicalSkills?.length ? (
        <>
          <h4>Canonical Skills</h4>
          <p>{data.canonicalSkills.join(', ')}</p>
        </>
      ) : null}
    </div>
  );
}
