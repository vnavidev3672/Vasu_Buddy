import React from 'react';
import { motion } from 'framer-motion';

export default function MessageBubble({ sender, text, emotion, onSpeak }) {
  const isUser = sender === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.22 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
    >
      <div className={`flex items-end gap-2 max-w-[82%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 shadow-sm ${
            isUser
              ? 'bg-orange-500 text-white'
              : 'bg-amber-100 dark:bg-slate-700 text-amber-700 dark:text-amber-300'
          }`}
        >
          {isUser ? '🧑' : '🤖'}
        </div>

        <div
          className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
            isUser
              ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-br-sm'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-100 dark:border-slate-700 rounded-bl-sm'
          }`}
        >
          <p className="whitespace-pre-wrap">{text}</p>
          {!isUser && (
            <div className="mt-1.5 flex items-center justify-between gap-3 text-[11px] text-slate-400">
              {emotion && <span className="capitalize">tone: {emotion}</span>}
              {onSpeak && (
                <button
                  type="button"
                  onClick={() => onSpeak(text)}
                  className="hover:text-orange-500 transition font-medium"
                  title="Read aloud"
                >
                  🔊 Listen
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
