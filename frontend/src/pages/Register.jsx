import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      setError('Please fill all fields');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await register({ username, email, password });
    } catch (err) {
      console.error('Register error:', err);
      if (err.code === 'ECONNABORTED') {
        setError('Connection timeout. Please check your internet.');
      } else if (err.response?.status === 409) {
        setError('Username or email already exists.');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Unable to connect to server. Try again later.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-600 relative overflow-hidden">
      {/* Background Glow Circles */}
      <div className="absolute w-72 h-72 bg-white/13 rounded-full blur-3xl top-10 left-10 animate-pulse" />
      <div className="absolute w-72 h-72 bg-white/10 rounded-full blur-3xl bottom-10 right-10 animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md backdrop-blur-xl bg-white/10 p-8 rounded-2xl shadow-2xl border border-white/20"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm shadow-lg">
            <span className="text-4xl">🎧</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-wide drop-shadow-md">
            NextTune
          </h1>
          <p className="text-white/70 text-sm mt-1">Create your account to start grooving!</p>
        </div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 p-3 bg-red-500/20 text-red-100 rounded-md text-sm border border-red-300/30"
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/60 transition-all"
            />
          </div>

          <div>
            <label className="block text-white/80 text-sm font-medium mb-2" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/60 transition-all"
            />
          </div>

          <div>
            <label className="block text-white/80 text-sm font-medium mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/60 transition-all"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            className={`w-full py-3 mt-4 font-semibold rounded-lg transition-all ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed text-white'
                : 'bg-white text-purple-700 hover:bg-gray-100 shadow-md'
            }`}
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? 'Creating account...' : 'Sign Up'}
          </motion.button>
        </form>

        {/* Footer */}
        <p className="text-center text-white/80 text-sm mt-6">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-white font-semibold hover:underline hover:text-yellow-300 transition-colors"
          >
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
