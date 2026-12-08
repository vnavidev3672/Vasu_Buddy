import { useEffect, useState } from 'react';
import axios from 'axios';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    let active = true;
    axios
      .get('/api/auth/me', { withCredentials: true })
      .then((res) => {
        if (active) setUser(res.data.user);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const signIn = async ({ username, password }) => {
    setSubmitting(true);
    setError(null);
    setMessage(null);
    try {
      const res = await axios.post(
        '/api/auth/signin',
        { username, password },
        { withCredentials: true }
      );
      setUser(res.data.user);
      setMessage(res.data.message || 'Logged in');
      return res.data;
    } catch (e) {
      setError(e.response?.data?.message || 'Sign-in failed. Check your credentials.');
      return null;
    } finally {
      setSubmitting(false);
    }
  };

  const signUp = async ({ name, username, password }) => {
    setSubmitting(true);
    setError(null);
    setMessage(null);
    try {
      const res = await axios.post(
        '/api/auth/signup',
        { name, username, password },
        { withCredentials: true }
      );
      setUser(res.data.user);
      setMessage(res.data.message || 'Account created');
      return res.data;
    } catch (e) {
      setError(e.response?.data?.message || 'Sign-up failed. Please try again.');
      return null;
    } finally {
      setSubmitting(false);
    }
  };

  const signOut = async () => {
    try {
      await axios.post('/api/auth/signout', {}, { withCredentials: true });
    } catch (_) {
      // ignore
    }
    setUser(null);
    setMessage(null);
    setError(null);
  };

  return { user, loading, submitting, error, message, signIn, signUp, signOut };
}
