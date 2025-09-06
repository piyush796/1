import axios from 'axios';
import FormData from 'form-data';
import { config } from '../config.js';

const BASE = 'https://apis.paralleldots.com/v4';

async function pdPost(path, fields) {
  if (!config.paralleldots.apiKey) return { mocked: true };
  const fd = new FormData();
  for (const [k, v] of Object.entries({ ...fields, api_key: config.paralleldots.apiKey })) fd.append(k, v);
  const { data } = await axios.post(`${BASE}/${path}`, fd, { headers: fd.getHeaders() });
  return data;
}

export async function extractKeywords(text) {
  return pdPost('keywords', { text });
}

export async function ner(text) {
  return pdPost('ner', { text });
}

export async function sentiment(text, lang_code = 'en') {
  return pdPost('sentiment', { text, lang_code });
}
