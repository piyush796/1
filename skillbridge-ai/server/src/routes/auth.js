import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { config } from '../config.js';

const router = Router();

router.post('/login', async (req, res) => {
  const { email, name } = req.body;
  if (!email) return res.status(400).json({ error: 'email required' });
  let user = await User.findOne({ email });
  if (!user) user = await User.create({ email, name });
  const token = jwt.sign({ id: user._id, email }, config.jwtSecret, { expiresIn: '7d' });
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
  res.json({ user, token });
});

router.post('/enrich', async (req, res) => {
  try {
    const { id, email } = req.body;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ error: 'not found' });
    const { enrichPerson } = await import('../services/fullcontact.js');
    const enriched = await enrichPerson({ email: email || user.email });
    user.enriched = enriched;
    await user.save();
    res.json({ enriched });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
