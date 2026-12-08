import axios from 'axios';
import { config } from '../config/env.js';

const LOCAL_KEYWORDS = {
  joy: ['happy', 'great', 'awesome', 'excited', 'glad', 'wonderful', 'love', 'good', 'amazing', 'feeling better', 'better now'],
  sadness: ['sad', 'down', 'depressed', 'unhappy', 'cry', 'lonely', 'miss', 'tired', 'upset', 'exhausted', 'feeling bad', 'bad today', 'hurt', 'teasing', 'teased'],
  anger: ['angry', 'mad', 'furious', 'annoyed', 'hate', 'frustrated', 'irritated'],
  fear: ['scared', 'afraid', 'anxious', 'nervous', 'worried', 'panic', 'stress', 'stressed', 'tressed', 'tressesd', 'overwhelmed', 'tension', 'burnout'],
  surprise: ['wow', 'whoa', 'shocked', 'surprised', 'unexpected'],
};

function localDetectEmotion(text) {
  const lowered = text.toLowerCase();
  for (const [emotion, words] of Object.entries(LOCAL_KEYWORDS)) {
    if (words.some((w) => lowered.includes(w))) {
      return { emotion, confidence: 0.78 };
    }
  }
  return { emotion: 'neutral', confidence: 0.7 };
}

function localSafetyCheck(text) {
  const lowered = text.toLowerCase();
  const crisis = ['kill myself', 'suicide', 'end my life', 'want to die', 'hurt myself'];
  if (crisis.some((phrase) => lowered.includes(phrase))) {
    return { safe: false, reason: 'self-harm' };
  }
  return { safe: true };
}

// Wrapper around the ML FastAPI microservice with graceful local fallback
export const mlClient = {
  async detectEmotion(text) {
    try {
      const resp = await axios.post(`${config.mlServiceUrl}/detect_emotion`, { text }, { timeout: 2500 });
      return resp.data;
    } catch {
      return localDetectEmotion(text);
    }
  },

  async safetyCheck(text) {
    try {
      const resp = await axios.post(`${config.mlServiceUrl}/safety_check`, { text }, { timeout: 2500 });
      return resp.data;
    } catch {
      return localSafetyCheck(text);
    }
  },

  async logEmotion(userId, emotion, confidence) {
    try {
      await axios.post(
        `${config.mlServiceUrl}/log_emotion`,
        { userId, emotion, confidence },
        { timeout: 2000 }
      );
    } catch {
      // Non-critical telemetry
    }
  },
};
