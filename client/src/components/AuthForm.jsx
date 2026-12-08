import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AuthForm({ onSignIn, onSignUp, submitting }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'signin') {
      onSignIn?.({ username: username.trim(), password });
    } else {
      onSignUp?.({ name: name.trim(), username: username.trim(), password });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-white dark:bg-slate-800/90 border border-orange-100 dark:border-slate-700 rounded-2xl shadow-xl p-6 sm:p-8"
    >
      <div className="flex rounded-xl bg-amber-50 dark:bg-slate-900 p-1 mb-6">
        <button
          type="button"
          onClick={() => setMode('signin')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition ${
            mode === 'signin'
              ? 'bg-white dark:bg-slate-800 text-orange-600 dark:text-amber-400 shadow-sm'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => setMode('signup')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition ${
            mode === 'signup'
              ? 'bg-white dark:bg-slate-800 text-orange-600 dark:text-amber-400 shadow-sm'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
          }`}
        >
          Create Account
        </button>
      </div>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
        {mode === 'signin' ? 'Welcome back' : 'Join Vasu’s Buddy'}
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        {mode === 'signin'
          ? 'Sign in to continue your conversation.'
          : 'Create an account to save your chat history & mood.'}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'signup' && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Your Name
            </label>
            <input
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
              placeholder="e.g. Vasu"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Username
          </label>
          <input
            required
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Password
          </label>
          <input
            required
            type="password"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          disabled={submitting}
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold shadow-md shadow-orange-500/20 hover:shadow-orange-500/35 disabled:opacity-60 transition"
        >
          {submitting
            ? 'Please wait...'
            : mode === 'signin'
            ? 'Sign In'
            : 'Create Account'}
        </motion.button>
      </form>

      <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
        By continuing, you agree to our{' '}
        <Link to="/privacy" className="text-orange-600 dark:text-amber-400 font-medium hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    </motion.div>
  );
}
