
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await authAPI.register(formData);
      // On success, show message and redirect to login
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      console.error('Registration error:', err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Registration failed. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-xs">
        {/* Logo and App Name */}
        <div className="flex flex-col items-center mb-6">
          <span className="text-2xl font-semibold">🔺</span>
          <h1 className="text-xl font-bold">SoundStream</h1>
        </div>

        <h2 className="text-center text-md font-medium mb-4">Create new account</h2>

        <form className="bg-white rounded px-4 pt-4 pb-6 mb-4" onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="appearance-none border border-gray-200 rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-black bg-gray-100 placeholder-gray-500"
              type="text"
              placeholder="Username"
              required
            />
          </div>
          <div className="mb-3">
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="appearance-none border border-gray-200 rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-black bg-gray-100 placeholder-gray-500"
              type="email"
              placeholder="Email"
              required
            />
          </div>
          <div className="mb-4">
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="appearance-none border border-gray-200 rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-black bg-gray-100 placeholder-gray-500"
              type="password"
              placeholder="Password"
              required
            />
          </div>
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
          <button
            type="submit"
            className="bg-black text-white font-semibold py-2 px-4 w-full rounded hover:opacity-90"
          >
            Register
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="underline text-blue-500">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
