import React from 'react';

export default function JobMarketInsights({ jobs, hist }) {
  return (
    <div style={{ border:'1px solid #eee', padding:16, borderRadius:12, marginTop:12 }}>
      <h3>Job Market Insights</h3>
      <div>
        {jobs?.map((q, i)=>(
          <details key={i} style={{ marginBottom:8 }}>
            <summary>{q.title} — {q.count} postings</summary>
            <ul>
              {q.results?.slice(0,5).map((r, idx)=>(
                <li key={idx}>
                  <a href={r.redirect_url} target="_blank">{r.title}</a> @ {r.company?.display_name} — {r.location?.display_name}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      {hist?.length ? (
        <div style={{ marginTop:8 }}>
          <h4>Salary Histograms (Adzuna)</h4>
          <pre style={{ whiteSpace:'pre-wrap' }}>{JSON.stringify(hist, null, 2)}</pre>
        </div>
      ) : null}
    </div>
  );
}
