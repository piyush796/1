import React from 'react';

export default function SkillGaps({ gaps }) {
  if (!gaps?.length) return null;
  return (
    <div style={{ border:'1px solid #eee', padding:16, borderRadius:12, marginTop:12 }}>
      <h3>Skill Gaps</h3>
      <p>{gaps.join(', ')}</p>
    </div>
  );
}
