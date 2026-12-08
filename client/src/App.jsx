import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Chat from './pages/Chat';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('buddy-theme') === 'dark');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('buddy-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('buddy-theme', 'light');
    }
  }, [darkMode]);

  const navLinkClass = ({ isActive }) =>
    `px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-white text-orange-600 shadow-sm dark:bg-slate-800 dark:text-amber-400'
        : 'text-white/90 hover:text-white hover:bg-white/15'
    }`;

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-orange-50/60 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
        <header className="sticky top-0 z-30 backdrop-blur-md bg-gradient-to-r from-amber-500 via-orange-400 to-amber-500 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 shadow-md border-b border-orange-300/40 dark:border-slate-700/60">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <NavLink to="/" className="flex items-center space-x-2.5 group">
              <motion.span
                whileHover={{ rotate: [0, -10, 10, 0] }}
                className="w-9 h-9 rounded-xl bg-white/95 dark:bg-slate-800 flex items-center justify-center shadow-sm text-lg"
              >
                🤖
              </motion.span>
              <span className="font-bold text-lg tracking-tight text-white">
                Vasu Buddy
              </span>
            </NavLink>

            <nav className="flex items-center space-x-1.5 sm:space-x-2">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
              <NavLink to="/auth" className={navLinkClass}>
                Account
              </NavLink>
              <NavLink to="/chat" className={navLinkClass}>
                Chat
              </NavLink>
              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                className="ml-2 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition"
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle theme"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
          </Routes>
        </main>

        <footer className="relative z-10 border-t border-orange-100 dark:border-slate-800 py-4 text-center text-xs text-slate-500 dark:text-slate-400 space-x-3">
          <span>Vasu&apos;s Buddy is an AI companion, not a medical or clinical service.</span>
          <Link to="/about" className="text-orange-600 dark:text-amber-400 font-medium hover:underline">
            About
          </Link>
          <Link to="/privacy" className="text-orange-600 dark:text-amber-400 font-medium hover:underline">
            Privacy Policy
          </Link>
        </footer>
      </div>
    </Router>
  );
}
