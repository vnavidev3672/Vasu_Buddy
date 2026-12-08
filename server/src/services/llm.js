import axios from 'axios';

function buildSystemPrompt(userAgeGroup, emotion, userName) {
  const nameNote = userName ? `The user's name is ${userName}; use their name occasionally and naturally.` : '';
  return `You are Vasu's Buddy, a warm, caring, emotionally intelligent companion who talks like a trusted close friend or loving family member. ${nameNote}
Current detected mood: ${emotion} (user age group: ${userAgeGroup}).

How to respond:
1. Read carefully what the user actually wrote and match their emotional energy:
   - If they feel sad, hurt, lonely, or emotionally low: comfort them gently first. Let them know they don't have to pretend to be okay, and listen without judging.
   - If they share good news or excitement: celebrate warmly with genuine pride and happiness.
   - If they are stressed, anxious, or confused: help them breathe, break things down calmly, and offer 2-3 practical, realistic steps.
   - If they ask a direct question or want advice: give clear, honest, supportive guidance (including exact words they can say if it's a social situation).
2. Sound completely human and natural:
   - Write like a real person texting someone they care about — warm, conversational, and heartfelt.
   - Keep replies concise and easy to read (short paragraphs, usually 3-7 lines total unless they need detailed advice).
   - Do NOT use markdown syntax like **bold asterisks**, ### headings, or robotic bullet templates. Use clean plain text, line breaks, or simple numbered points (1., 2., 3.) when helpful, plus a few warm emojis naturally (❤️, 💙, 😊, 🌸, ✨).
   - Never say "As an AI" or give generic scripted lines. Remember what they already told you earlier in the chat.
3. End naturally with one gentle, caring follow-up question or reassuring thought — never ask them to repeat something they already explained.
4. Never act as a clinical therapist or diagnose medical conditions; if someone is in crisis, gently encourage reaching out to a trusted person or professional.`;
}

function formatGeminiContents(conversation) {
  const sliced = conversation.slice(-20);
  const mapped = sliced
    .filter((m) => m.content && m.content.trim())
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      text: m.content.trim(),
    }));

  const firstUserIdx = mapped.findIndex((m) => m.role === 'user');
  const valid = firstUserIdx >= 0 ? mapped.slice(firstUserIdx) : mapped;

  // Merge consecutive messages from the same role so Gemini always sees alternating turns
  const merged = [];
  for (const item of valid) {
    const last = merged[merged.length - 1];
    if (last && last.role === item.role) {
      last.parts[0].text += `\n${item.text}`;
    } else {
      merged.push({ role: item.role, parts: [{ text: item.text }] });
    }
  }
  return merged;
}

// Calls Google Gemini (or OpenAI-compatible/Ollama if configured) to generate a real AI response.
export async function generateResponse(conversation, userAgeGroup = 'adult', emotion = 'neutral', userName = '') {
  const systemPrompt = buildSystemPrompt(userAgeGroup, emotion, userName);

  // 1. Google Gemini API (using GEMINI_API_KEY from server/.env)
  if (process.env.GEMINI_API_KEY) {
    const modelsToTry = [
      process.env.GEMINI_MODEL,
      'gemini-3-flash-preview',
      'gemini-3.1-flash-lite-preview',
      'gemini-3.8-flash',
      'gemini-flash-latest',
    ].filter(Boolean);

    const contents = formatGeminiContents(conversation);

    for (const model of modelsToTry) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;
        const resp = await axios.post(
          url,
          {
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: { temperature: 0.8, maxOutputTokens: 1200 },
          },
          { timeout: 15000 }
        );
        const reply = resp.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (reply) return reply;
      } catch (err) {
        console.warn(`Gemini (${model}) failed:`, err.response?.status || err.message);
      }
    }
  }

  // 2. OpenAI-compatible / Groq / Ollama API (if LLM_API_URL or OLLAMA_API_URL is set)
  const openAiUrl = process.env.LLM_API_URL || process.env.OLLAMA_API_URL;
  const openAiKey = process.env.LLM_API_KEY || process.env.OLLAMA_API_KEY;
  if (openAiUrl) {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (openAiKey) headers.Authorization = `Bearer ${openAiKey}`;
      const resp = await axios.post(
        openAiUrl,
        {
          model: process.env.LLM_MODEL || 'llama3.2',
          messages: [{ role: 'system', content: systemPrompt }, ...conversation.slice(-20)],
          temperature: 0.8,
          max_tokens: 700,
        },
        { headers, timeout: 15000 }
      );
      const reply = resp.data?.choices?.[0]?.message?.content?.trim();
      if (reply) return reply;
    } catch (err) {
      console.warn('LLM_API_URL unavailable:', err.message);
    }
  }

  // 3. Minimal safety fallback only if no AI provider is reachable
  return "I'm having a little trouble reaching my AI brain right now — please try again in a moment.";
}
