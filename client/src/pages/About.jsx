import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BuddyMascot from '../assets/BuddyMascot';

const whoItHelps = [
  {
    icon: '🫂',
    title: 'When You Feel Alone',
    desc: 'If you do not have anyone around to talk to right now, Vasu’s Buddy is always here to listen like a caring friend.',
  },
  {
    icon: '💙',
    title: 'When You Feel Emotionally Overwhelmed',
    desc: 'On heavy days when everything feels like too much, Buddy offers calm, gentle support without rushing or judging you.',
  },
  {
    icon: '🤫',
    title: 'When You Cannot Tell Anyone Else',
    desc: 'Share what is truly going on in your mind in a private space — whether it is stress, hurt, confusion, or even a small win.',
  },
];

const whatYouGet = [
  'Empathetic, human-like replies tailored to your current mood.',
  'Both typing and Voice chat (speak aloud and listen to Buddy’s replies).',
  'Full control over your memory with Clear Chat and New Chat.',
  'Built-in safety awareness and respectful, judgment-free support 24/7.',
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="bg-white dark:bg-slate-800/90 border border-orange-100 dark:border-slate-700 rounded-2xl shadow-xl p-6 sm:p-10 text-center">
        <div className="flex justify-center mb-3">
          <BuddyMascot mood="joy" className="w-24 h-24" />
        </div>
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 mb-3">
          About Vasu&apos;s Buddy
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          A Safe Space When You Need Someone to Listen
        </h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Sometimes we carry feelings we cannot easily share with family or friends — loneliness, stress, heartbreak, or silent worries. Vasu&apos;s Buddy was built so you never have to bottle everything up alone.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {whoItHelps.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 + idx * 0.08 }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-orange-100 dark:border-slate-700 shadow-sm"
          >
            <div className="text-3xl mb-3">{item.icon}</div>
            <h2 className="font-bold text-lg text-slate-900 dark:text-white">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-800/90 border border-orange-100 dark:border-slate-700 rounded-2xl shadow-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            What Vasu&apos;s Buddy Gives You
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {whatYouGet.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/chat" className="shrink-0">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold shadow-md"
          >
            💬 Talk to Buddy
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}

