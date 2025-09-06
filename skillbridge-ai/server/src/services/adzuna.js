import axios from 'axios';
import { config } from '../config.js';

const ADZUNA_BASE = 'http://api.adzuna.com/v1/api';

export async function searchJobs({ what, where, page = 1, results_per_page = 20 }) {
  const { appId, appKey, country } = config.adzuna;
  if (!appId || !appKey) return { results: [], count: 0, note: 'No Adzuna keys – returning empty' };
  const url = `${ADZUNA_BASE}/jobs/${country}/search/${page}`;
  const { data } = await axios.get(url, {
    params: {
      app_id: appId,
      app_key: appKey,
      results_per_page,
      what,
      where,
      'content-type': 'application/json'
    }
  });
  return data;
}

export async function salaryHistogram({ what, where }) {
  const { appId, appKey, country } = config.adzuna;
  if (!appId || !appKey) return { histogram: {}, note: 'No Adzuna keys – mock' };
  const url = `${ADZUNA_BASE}/jobs/${country}/histogram`;
  const { data } = await axios.get(url, {
    params: { app_id: appId, app_key: appKey, what, where }
  });
  return data;
}
