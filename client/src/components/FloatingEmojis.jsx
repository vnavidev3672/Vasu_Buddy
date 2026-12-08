import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MOOD_EMOJIS = {
  celebration: ['🎉', '🥳', '🎊', '🏆', '✨', '👏'],
  joy: ['😊', '✨', '💛', '🌟', '😄', '🌸'],
  sadness: ['😢', '💙', '😔', '🌧️', '🫂', '💧'],
  anger: ['😤', '💢', '🔥', '😠', '⚡'],
  fear: ['😟', '🫂', '🌿', '🌬️', '💙'],
  surprise: ['😮', '🤩', '✨', '⚡', '🌟'],
  neutral: ['😊', '💬', '✨', '🤖', '💛', '🌸'],
};

const SLOTS = [
  { left: '4%', top: '18%', size: 'text-3xl', duration: 6.5, delay: 0 },
  { left: '10%', top: '42%', size: 'text-4xl', duration: 7.5, delay: 0.6 },
  { left: '6%', top: '68%', size: 'text-2xl', duration: 6.0, delay: 1.2 },
  { left: '15%', top: '82%', size: 'text-3xl', duration: 8.0, delay: 0.3 },
  { left: '16%', top: '24%', size: 'text-2xl', duration: 7.0, delay: 1.5 },
  { left: '12%', top: '56%', size: 'text-3xl', duration: 6.8, delay: 0.9 },
  { left: '84%', top: '20%', size: 'text-3xl', duration: 7.2, delay: 0.4 },
  { left: '90%', top: '44%', size: 'text-4xl', duration: 6.4, delay: 1.0 },
  { left: '82%', top: '66%', size: 'text-2xl', duration: 7.8, delay: 0.2 },
  { left: '92%', top: '78%', size: 'text-3xl', duration: 6.9, delay: 1.4 },
  { left: '87%', top: '30%', size: 'text-2xl', duration: 8.2, delay: 0.8 },
  { left: '85%', top: '54%', size: 'text-3xl', duration: 6.6, delay: 1.7 },
  { left: '22%', top: '12%', size: 'text-2xl', duration: 7.4, delay: 0.5 },
  { left: '76%', top: '13%', size: 'text-2xl', duration: 7.1, delay: 1.1 },
];

export default function FloatingEmojis({ mood = 'neutral' }) {
  const emojis = MOOD_EMOJIS[mood] || MOOD_EMOJIS.neutral;

  const items = useMemo(
    () =>
      SLOTS.map((slot, idx) => ({
        ...slot,
        emoji: emojis[idx % emojis.length],
        id: `${mood}-${idx}`,
      })),
    [mood, emojis]
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={mood}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full h-full"
        >
          {items.map((item, idx) => (
            <motion.span
              key={item.id}
              style={{ left: item.left, top: item.top }}
              className={`absolute ${item.size} opacity-45 dark:opacity-35 drop-shadow-sm`}
              animate={{
                y: [0, -24, 0, 14, 0],
                x: [0, idx % 2 === 0 ? 10 : -10, 0],
                rotate: [0, idx % 2 === 0 ? 12 : -12, 0],
                scale: [0.95, 1.12, 0.95],
              }}
              transition={{
                duration: item.duration,
                delay: item.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {item.emoji}
            </motion.span>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

