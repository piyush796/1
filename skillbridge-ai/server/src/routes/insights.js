import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import Assessment from '../models/Assessment.js';

const router = Router();

router.get('/latest', requireAuth, async (req, res) => {
  const doc = await Assessment.findOne({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(doc || {});
});

export default router;
