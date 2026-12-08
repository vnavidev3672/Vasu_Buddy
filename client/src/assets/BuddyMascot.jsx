import React from 'react';
import { motion } from 'framer-motion';

export default function BuddyMascot({ mood = 'neutral', className = 'w-28 h-28' }) {
  const accentColors = {
    joy: '#F59E0B',
    sadness: '#3B82F6',
    anger: '#EF4444',
    fear: '#8B5CF6',
    surprise: '#EC4899',
    neutral: '#FB923C',
  };
  const accent = accentColors[mood] || accentColors.neutral;

  return (
    <motion.svg
      viewBox="0 0 120 120"
      className={className}
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      aria-label="Vasu's Buddy Mascot"
    >
      {/* Soft glow */}
      <circle cx="60" cy="64" r="46" fill={accent} opacity="0.16" />
      {/* Antenna */}
      <line x1="60" y1="22" x2="60" y2="12" stroke={accent} strokeWidth="4" strokeLinecap="round" />
      <motion.circle
        cx="60"
        cy="10"
        r="5"
        fill={accent}
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      {/* Head */}
      <rect x="22" y="24" width="76" height="68" rx="28" fill="#FFFBEB" stroke={accent} strokeWidth="4" />
      {/* Visor */}
      <rect x="32" y="38" width="56" height="32" rx="14" fill="#1E293B" />
      {/* Eyes */}
      <motion.ellipse
        cx="46"
        cy="54"
        rx="4.5"
        ry="5.5"
        fill="#FBBF24"
        animate={{ scaleY: [1, 0.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, repeatDelay: 2.5 }}
      />
      <motion.ellipse
        cx="74"
        cy="54"
        rx="4.5"
        ry="5.5"
        fill="#FBBF24"
        animate={{ scaleY: [1, 0.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, repeatDelay: 2.5 }}
      />
      {/* Smile */}
      {mood === 'sadness' ? (
        <path d="M48 80 Q60 74 72 80" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M46 76 Q60 86 74 76" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      )}
      {/* Cheeks */}
      <circle cx="34" cy="72" r="4" fill="#FCA5A5" opacity="0.7" />
      <circle cx="86" cy="72" r="4" fill="#FCA5A5" opacity="0.7" />
    </motion.svg>
  );
}

