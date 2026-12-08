import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { Chat } from '../models/Chat.js';
import { mlClient } from '../services/mlClient.js';
import { generateResponse } from '../services/llm.js';

const router = express.Router();
router.use(express.json());

// Helper to get or create a chat document for a user
async function getUserChat(userId) {
  let chat = await Chat.findOne({ userId });
  if (!chat) {
    chat = new Chat({ userId, messages: [] });
    await chat.save();
  }
  return chat;
}

/**
 * GET /chat
 * Returns chat history for the authenticated user.
 */
router.get('/', authMiddleware, async (req, res) => {
  try {
    const chat = await getUserChat(req.userId);
    res.json({ messages: chat.messages });
  } catch (err) {
    console.error('Fetch chat error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * POST /chat
 * Body: { text: string }
 * Returns bot reply, detected emotion, safety flag.
 */
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Text is required' });

    // 1️⃣ Safety check
    const safety = await mlClient.safetyCheck(text);
    if (!safety.safe) {
      // Return a caring, non‑advisory message
      const safeMessage = "I’m really sorry you’re feeling like this. It might help to talk to someone you trust or a professional. I’m here for you, but please reach out to a caring person right now.";
      return res.json({ safe: false, reply: safeMessage, emotion: null });
    }

    // 2️⃣ Emotion detection
    const { emotion, confidence } = await mlClient.detectEmotion(text);

    // 3️⃣ Persist user message
    const chat = await getUserChat(req.userId);
    chat.messages.push({ sender: 'user', text, emotion, timestamp: new Date() });
    await chat.save();

    // 4️⃣ Log emotion trend (optional async fire‑and‑forget)
    mlClient.logEmotion(req.userId, emotion, confidence).catch(console.error);

    // 5️⃣ Determine age group – we store it on the user doc (simple version)
    const ageGroup = req.user.ageGroup || 'adult'; // fallback

    // 6️⃣ Generate bot reply via LLM
    const conversation = chat.messages.map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text }));
    const botReply = await generateResponse(conversation, ageGroup, emotion, req.user?.name);

    // 7️⃣ Persist bot message (no emotion – could be inferred later)
    chat.messages.push({ sender: 'bot', text: botReply, timestamp: new Date() });
    await chat.save();

    res.json({ safe: true, reply: botReply, emotion, confidence });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

