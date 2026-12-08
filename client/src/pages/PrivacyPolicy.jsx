import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const sections = [
  {
    title: '1. Information We Collect',
    body: 'When you create an account on Vasu’s Buddy, we store your display name, username, and a securely hashed password. When you chat, your messages and detected mood labels are saved to your private conversation history so Buddy can remember context across sessions.',
  },
  {
    title: '2. How Your Messages & Voice Are Processed',
    body: 'To generate empathetic, context-aware replies, your chat messages are sent securely from our server to our configured AI provider (Google Gemini). If you use the Voice button, speech-to-text and text-to-speech run through your device or browser speech engine.',
  },
  {
    title: '3. Data Storage & Security',
    body: 'Passwords are encrypted using bcrypt hashing, and your login session is protected using HTTP-only authentication cookies. We never sell, rent, or share your personal conversations with advertisers.',
  },
  {
    title: '4. Your Privacy Controls',
    body: 'You stay in control of your conversations at all times: use "Clear Chat" to clear messages from your screen while keeping memory, or use "New Chat" to permanently delete your saved chat history from the database.',
  },
  {
    title: '5. AI Companion Disclaimer & Safety',
    body: 'Vasu’s Buddy is an AI emotional-support companion designed for friendly conversation and reflection. It is NOT a licensed therapist, counselor, or medical service. If you are experiencing severe distress or a crisis, please contact a trusted person, local doctor, or emergency helpline immediately.',
  },
];

export default function PrivacyPolicy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-3xl mx-auto bg-white dark:bg-slate-800/90 border border-orange-100 dark:border-slate-700 rounded-2xl shadow-xl p-6 sm:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-700 pb-5 mb-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 mb-2">
            Trust &amp; Safety
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Last updated: December 2026
          </p>
        </div>

        <Link
          to="/chat"
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-semibold shadow-sm hover:opacity-95 transition"
        >
          Back to Chat
        </Link>
      </div>

      <div className="space-y-6">
        {sections.map((sec) => (
          <section key={sec.title}>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
              {sec.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </motion.div>
  );
}

