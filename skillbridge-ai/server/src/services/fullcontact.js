import axios from 'axios';
import { config } from '../config.js';

export async function enrichPerson({ email, phone, twitter }) {
  if (!config.fullcontact.apiKey) return { mocked: true };
  const url = 'https://api.fullcontact.com/v3/person.enrich';
  const { data } = await axios.post(url, { email, phone, twitter }, {
    headers: { Authorization: `Bearer ${config.fullcontact.apiKey}` }
  });
  return data;
}
