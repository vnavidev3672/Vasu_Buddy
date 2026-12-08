import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import MessageBubble from './MessageBubble';
import MoodIndicator from './MoodIndicator';
import VoiceCard from './VoiceCard';
import BuddyMascot from '../assets/BuddyMascot';
import FloatingEmojis from './FloatingEmojis';
import { useChat } from '../hooks/useChat';

const QUICK_PROMPTS = [
  'Hey Buddy, how are you?',
  "I'm feeling a bit stressed today",
  'Something awesome happened!',
];

export default function ChatWindow() {
  const {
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
  } = useChat();

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, isSending]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto py-16 text-center text-slate-500">
        Loading your conversation...
      </div>
    );
  }

  if (authRequired) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto mt-10 bg-white dark:bg-slate-800 border border-orange-100 dark:border-slate-700 rounded-2xl shadow-xl p-8 text-center"
      >
        <div className="flex justify-center mb-3">
          <BuddyMascot mood="neutral" className="w-24 h-24" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Sign in to chat with Buddy
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Your messages and mood history are private to your account.
        </p>
        <Link to="/auth">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold shadow-md"
          >
            Sign In / Create Account
          </motion.button>
        </Link>
      </motion.div>
    );
  }

  const lastMsgsText = history
    .slice(-2)
    .map((m) => m.text?.toLowerCase() || '')
    .join(' ');
  const isCelebration = /congrat|selected|won\b|success|proud of you|achieved|promotion|new car/.test(
    lastMsgsText
  );
  const visualMood = isCelebration ? 'celebration' : currentMood;

  return (
    <>
      <FloatingEmojis mood={visualMood} />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 max-w-3xl mx-auto bg-white dark:bg-slate-800/90 border border-orange-100 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden flex flex-col h-[76vh]"
      >
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-700 bg-amber-50/70 dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <BuddyMascot mood={currentMood} className="w-11 h-11" />
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white leading-tight">
              Vasu&apos;s Buddy
            </h2>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              ● Online &amp; listening
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <MoodIndicator mood={currentMood} />
          <button
            type="button"
            onClick={() => setVoiceReplyEnabled((v) => !v)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
              voiceReplyEnabled
                ? 'bg-orange-500 text-white border-orange-500'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
            title="Toggle automatic voice replies"
          >
            {voiceReplyEnabled ? '🔊 Voice On' : '🔇 Voice Off'}
          </button>
          <button
            type="button"
            onClick={clearChat}
            disabled={history.length === 0 || isSending}
            className="px-3 py-1 rounded-full text-xs font-semibold border bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-orange-400 disabled:opacity-45 transition"
            title="Clear screen only — Buddy still remembers your previous chat"
          >
            🧹 Clear Chat
          </button>
          <button
            type="button"
            onClick={newChat}
            disabled={isSending}
            className="px-3 py-1 rounded-full text-xs font-semibold border bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-300 border-orange-200 dark:border-orange-800 hover:bg-orange-100 disabled:opacity-45 transition"
            title="Forget all previous chat and start fresh"
          >
            ✨ New Chat
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-slate-50/60 dark:bg-slate-900/40">
        {history.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <BuddyMascot mood="joy" className="w-24 h-24 mb-3" />
            <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">
              Start a conversation
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
              Type a message below, tap Voice to speak, or pick a quick starter:
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-slate-800 border border-orange-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-orange-400 hover:text-orange-600 transition shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {history.map((msg, i) => (
          <MessageBubble
            key={i}
            sender={msg.sender}
            text={msg.text}
            emotion={msg.emotion}
            onSpeak={speakText}
          />
        ))}

        {isSending && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 pl-10 py-2"
          >
            <span className="inline-flex space-x-1">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce [animation-delay:150ms]" />
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-bounce [animation-delay:300ms]" />
            </span>
            <span>Buddy is thinking...</span>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {error && (
        <div className="px-4 py-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-300 text-xs text-center">
          {error}
        </div>
      )}

      {/* Input Bar */}
      <div className="p-3.5 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2">
        <VoiceCard
          disabled={isSending}
          onTranscript={(spoken) => sendMessage(spoken)}
        />
        <input
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
          placeholder="Type a message or use Voice..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isSending}
        />
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          type="button"
          disabled={isSending || !text.trim()}
          onClick={() => sendMessage()}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm shadow-md disabled:opacity-50 transition"
        >
          Send
        </motion.button>
      </div>
    </motion.div>
    </>
  );
}
