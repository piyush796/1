import { Router } from 'express';
import { z } from 'zod';
import Assessment from '../models/Assessment.js';
import { requireAuth } from '../middleware/auth.js';
import { extractKeywords, ner, sentiment } from '../services/paralleldots.js';
import { autocompleteSkillsFragment, autocompleteJobsFragment } from '../services/openskills.js';
import { searchJobs, salaryHistogram } from '../services/adzuna.js';

const router = Router();

const InputSchema = z.object({
  skills: z.array(z.string()).default([]),
  interests: z.array(z.string()).default([]),
  location: z.string().default('')
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const input = InputSchema.parse(req.body);
    const textBlob = `${input.skills.join(', ')}. ${input.interests.join(', ')}`;

    const [kw, entities, senti] = await Promise.all([
      extractKeywords(textBlob),
      ner(textBlob),
      sentiment(textBlob)
    ]);

    const keywords = (kw?.keywords || kw?.data || [])
      .map(k => (k.keyword || k.tag || k.text || '').toLowerCase())
      .filter(Boolean);

    const entityTerms = (entities?.entities || entities?.data || [])
      .map(e => (e.entity || e.category || e.text || '').toLowerCase())
      .filter(Boolean);

    const searchTerms = Array.from(new Set([...input.skills, ...input.interests, ...keywords, ...entityTerms]))
      .slice(0, 8);

    const [skillMaps, jobMaps] = await Promise.all([
      Promise.all(searchTerms.map(t => autocompleteSkillsFragment(t))),
      Promise.all(searchTerms.map(t => autocompleteJobsFragment(t)))
    ]);

    const canonicalSkills = Array.from(new Set(skillMaps.flat().map(s => s.skill_name))).slice(0, 25);
    const canonicalJobs = Array.from(new Set(jobMaps.flat().map(j => j.normalized_job_title))).slice(0, 10);

    const adzunaQueries = await Promise.all(
      (canonicalJobs.length ? canonicalJobs : searchTerms).slice(0, 5).map(title =>
        searchJobs({ what: title, where: input.location || undefined, results_per_page: 10 })
          .then(r => ({ title, count: r?.count || 0, results: r?.results || [] }))
          .catch(() => ({ title, count: 0, results: [] }))
      )
    );

    const histos = await Promise.all(
      adzunaQueries.slice(0, 3).map(q =>
        salaryHistogram({ what: q.title, where: input.location || undefined })
          .then(h => ({ title: q.title, histogram: h?.histogram || {} }))
          .catch(() => ({ title: q.title, histogram: {} }))
      )
    );

    const jobDescText = adzunaQueries.flatMap(q => q.results.map(r => r.description || '')).join(' ');
    const jobDescKw = await extractKeywords(jobDescText);
    const marketKeywords = (jobDescKw?.keywords || jobDescKw?.data || []).map(k => (k.keyword || k.tag || k.text || '').toLowerCase());
    const userSkillsLower = new Set(input.skills.map(s => s.toLowerCase()));
    const skillGaps = Array.from(new Set(marketKeywords.filter(k => !userSkillsLower.has(k)))).slice(0, 15);

    const recommendations = {
      topJobs: adzunaQueries
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)
        .map(q => ({ jobTitle: q.title, openings: q.count })),
      canonicalSkills,
      skillGaps,
      sentiment: senti
    };

    const payload = {
      input,
      analysis: { keywords, entities: entityTerms, sentiment: senti },
      recommendations,
      jobs: { adzuna: adzunaQueries, histograms: histos }
    };

    const rec = await Assessment.create({ user: req.user.id, ...payload });
    res.json(rec);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

export default router;
