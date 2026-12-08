import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function VoiceCard({ onTranscript, disabled }) {
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const SpeechRecognition =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const toggleListening = () => {
    if (!SpeechRecognition) {
      alert('Voice input is supported in Chrome or Edge browsers.');
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const spokenText = event.results?.[0]?.[0]?.transcript;
      if (spokenText && onTranscript) {
        onTranscript(spokenText);
      }
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      disabled={disabled}
      onClick={toggleListening}
      title={listening ? 'Stop listening' : 'Speak a message'}
      className={`px-3.5 py-2.5 rounded-xl font-medium text-sm transition flex items-center gap-1.5 border ${
        listening
          ? 'bg-red-500 text-white border-red-500 animate-pulse shadow-md shadow-red-500/30'
          : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:border-orange-400'
      }`}
    >
      <span>🎙️</span>
      <span className="hidden sm:inline">{listening ? 'Listening...' : 'Voice'}</span>
    </motion.button>
  );
}
