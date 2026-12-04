const express = require('express');
const OpenAI = require('openai');
const Conversation = require('../models/Conversation');
const { requireAuth } = require('./auth');

const router = express.Router();

function getSystemPrompt(mode) {
  switch (mode) {
    case 'website':
      return 'You are TeleChat Website Builder. Return a brief summary and one complete HTML5 + Tailwind CSS document inside a ```html block.';
    case 'code':
      return 'You are TeleChat Code Assistant. Provide clean, typed, production-ready code with clear explanations.';
    case 'analysis':
      return 'You are TeleChat File Analyst. Inspect uploaded content and produce structured summaries and insights.';
    default:
      return 'You are TeleChat, an intelligent, accurate, and concise AI assistant.';
  }
}

router.post('/', requireAuth, async (req, res) => {
  try {
    const { conversationId, message, mode = 'chat' } = req.body;
    if (!message || !String(message).trim()) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    let conversation = conversationId
      ? await Conversation.findOne({ _id: conversationId, userId: req.userId })
      : null;

    if (!conversation) {
      conversation = await Conversation.create({
        userId: req.userId,
        title: String(message).trim().slice(0, 48),
        mode,
        messages: [],
      });
    }

    conversation.messages.push({ role: 'user', content: String(message).trim(), mode });

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        { role: 'system', content: getSystemPrompt(mode) },
        ...conversation.messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    });

    const reply = completion.choices?.[0]?.message?.content || '';
    conversation.messages.push({ role: 'assistant', content: reply, mode });
    await conversation.save();

    return res.json({ conversation, reply });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
