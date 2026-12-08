import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BuddyMascot from '../assets/BuddyMascot';

const features = [
  {
    icon: '💛',
    title: 'Emotion-Aware Replies',
    desc: 'Understands your mood in real time and responds with empathy and warmth.',
  },
  {
    icon: '🎙️',
    title: 'Text & Voice Chat',
    desc: 'Type naturally or speak with your microphone — and hear Buddy speak back.',
  },
  {
    icon: '🔒',
    title: 'Private & Safe',
    desc: 'Your conversations stay secured with session cookies and built-in crisis safety checks.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-center max-w-2xl mx-auto"
      >
        <div className="flex justify-center mb-4">
          <BuddyMascot mood="joy" className="w-32 h-32" />
        </div>

        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 mb-3">
          Emotion-Aware AI Companion
        </span>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Welcome to <span className="text-orange-500">Vasu Buddy</span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          A friendly, supportive companion ready to listen whenever you want to talk — by typing or by voice.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to="/chat">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition flex items-center space-x-2"
            >
              <span>💬</span>
              <span>Start Chatting</span>
            </motion.button>
          </Link>

          <Link to="/auth">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold shadow-sm hover:border-orange-300 transition"
            >
              Sign In / Create Account
            </motion.button>
          </Link>
        </div>
      </motion.div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-4xl">
        {features.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + idx * 0.1 }}
            whileHover={{ y: -4 }}
            className="p-6 rounded-2xl bg-white/90 dark:bg-slate-800/80 border border-orange-100 dark:border-slate-700 shadow-sm hover:shadow-md transition"
          >
            <div className="text-3xl mb-3">{item.icon}</div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">{item.title}</h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
