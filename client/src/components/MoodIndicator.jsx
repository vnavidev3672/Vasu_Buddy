import React from 'react';
import { motion } from 'framer-motion';

const MOOD_STYLES = {
  joy: { emoji: '😊', label: 'Happy', bg: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' },
  sadness: { emoji: '💙', label: 'Low', bg: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' },
  anger: { emoji: '😤', label: 'Frustrated', bg: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300' },
  fear: { emoji: '😟', label: 'Anxious', bg: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300' },
  surprise: { emoji: '😮', label: 'Surprised', bg: 'bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-300' },
  neutral: { emoji: '😌', label: 'Calm', bg: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200' },
};

export default function MoodIndicator({ mood = 'neutral' }) {
  const style = MOOD_STYLES[mood] || MOOD_STYLES.neutral;

  return (
    <motion.div
      key={mood}
      initial={{ scale: 0.9, opacity: 0.7 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${style.bg}`}
      title={`Detected mood: ${style.label}`}
    >
      <span>{style.emoji}</span>
      <span>Mood: {style.label}</span>
    </motion.div>
  );
}
