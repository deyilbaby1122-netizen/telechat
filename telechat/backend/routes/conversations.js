const express = require('express');
const Conversation = require('../models/Conversation');
const { requireAuth } = require('./auth');

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const conversations = await Conversation.find({ userId: req.userId })
    .select('title mode updatedAt createdAt')
    .sort({ updatedAt: -1 });
  res.json({ conversations });
});

router.get('/:id', requireAuth, async (req, res) => {
  const conversation = await Conversation.findOne({
    _id: req.params.id,
    userId: req.userId,
  });
  if (!conversation) return res.status(404).json({ error: 'Not found' });
  return res.json({ conversation });
});

router.delete('/:id', requireAuth, async (req, res) => {
  const result = await Conversation.deleteOne({
    _id: req.params.id,
    userId: req.userId,
  });
  if (!result.deletedCount) return res.status(404).json({ error: 'Not found' });
  return res.json({ deleted: true });
});

module.exports = router;
