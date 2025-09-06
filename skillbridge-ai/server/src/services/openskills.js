import axios from 'axios';

const BASE = 'http://api.dataatwork.org/v1';

export async function autocompleteSkillsFragment(fragment) {
  const url = `${BASE}/skills/autocomplete`;
  const { data } = await axios.get(url, { params: { contains: fragment } });
  return data;
}

export async function autocompleteJobsFragment(fragment) {
  const url = `${BASE}/jobs/autocomplete`;
  const { data } = await axios.get(url, { params: { contains: fragment } });
  return data;
}

export async function listJobs(limit = 20, offset = 0) {
  const url = `${BASE}/jobs`;
  const { data } = await axios.get(url, { params: { limit, offset } });
  return data;
}
