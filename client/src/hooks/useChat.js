import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

export function useChat() {
  const [history, setHistory] = useState([]);
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [currentMood, setCurrentMood] = useState('neutral');
  const [error, setError] = useState(null);
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(false);

  const speakText = useCallback((replyText) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(replyText);
    utterance.rate = 1;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
  }, []);

  useEffect(() => {
    let active = true;
    api
      .get('/api/chat')
      .then((res) => {
        if (!active) return;
        const msgs = res.data?.messages || [];
        setHistory(msgs);
        const lastWithEmotion = [...msgs].reverse().find((m) => m.emotion);
        if (lastWithEmotion?.emotion) setCurrentMood(lastWithEmotion.emotion);
        setAuthRequired(false);
      })
      .catch((err) => {
        if (!active) return;
        if (err.response?.status === 401) {
          setAuthRequired(true);
        } else {
          setError('Could not load chat history.');
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const sendMessage = async (overrideText) => {
    const content = (typeof overrideText === 'string' ? overrideText : text).trim();
    if (!content || isSending) return;

    const userMsg = { sender: 'user', text: content, timestamp: new Date().toISOString() };
    setHistory((prev) => [...prev, userMsg]);
    if (typeof overrideText !== 'string') setText('');
    setIsSending(true);
    setError(null);

    try {
      const res = await api.post('/api/chat', { text: content });
      const detectedEmotion = res.data.emotion || 'neutral';
      setCurrentMood(detectedEmotion);

      const botMsg = {
        sender: 'bot',
        text: res.data.reply,
        emotion: detectedEmotion,
        timestamp: new Date().toISOString(),
      };
      setHistory((prev) => [...prev, botMsg]);

      if (voiceReplyEnabled && res.data.reply) {
        speakText(res.data.reply);
      }
    } catch (e) {
      if (e.response?.status === 401) {
        setAuthRequired(true);
      } else {
        setError(e.response?.data?.message || 'Unable to reach Buddy right now.');
      }
    } finally {
      setIsSending(false);
    }
  };

  // Clears visible messages on screen only; backend MongoDB retains full memory
  const clearChat = () => {
    setHistory([]);
    setCurrentMood('neutral');
    setError(null);
  };

  // Deletes chat history from backend so Buddy forgets all previous conversation
  const newChat = async () => {
    if (isSending) return;
    setError(null);
    try {
      await api.delete('/api/auth/chats');
      setHistory([]);
      setCurrentMood('neutral');
    } catch (e) {
      if (e.response?.status === 401) {
        setAuthRequired(true);
      } else {
        setError(e.response?.data?.message || 'Could not start a new chat.');
      }
    }
  };

  return {
    history,
    text,
    setText,
    isSending,
    isLoading,
    authRequired,
    currentMood,
    error,
    voiceReplyEnabled,
    setVoiceReplyEnabled,
    speakText,
    sendMessage,
    clearChat,
    newChat,
  };
}
