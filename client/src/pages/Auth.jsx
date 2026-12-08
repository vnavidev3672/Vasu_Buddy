import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../hooks/useAuth';

export default function Auth() {
  const { user, loading, submitting, error, signIn, signUp, signOut } = useAuth();

  if (loading) {
    return (
      <div className="max-w-md mx-auto py-16 text-center text-slate-500">
        Checking session...
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-6">
      {user ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-800/90 border border-orange-100 dark:border-slate-700 rounded-2xl shadow-xl p-8 text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-3xl">
            🎉
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Welcome, {user.name}!
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Signed in as <span className="font-medium">@{user.username}</span>
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <Link to="/chat">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold shadow-md"
              >
                💬 Go to Chat
              </motion.button>
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 transition"
            >
              Sign Out
            </button>
          </div>
        </motion.div>
      ) : (
        <>
          <AuthForm onSignIn={signIn} onSignUp={signUp} submitting={submitting} />

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-300 text-sm text-center"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
