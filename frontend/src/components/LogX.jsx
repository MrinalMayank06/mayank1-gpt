import React, { useState } from 'react';
import { data, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Eye } from 'lucide-react';
import { useAuth } from '../context/AuthProvider';

function LogX() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [, setAuthUser] = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(
        'http://localhost:4002/api/v1/user/login',
        formData,
        { withCredentials: true }
      );

      const { token, user, message } = res.data;

      if (!token || !user) {
        throw new Error('Invalid response from server');
      }

      // Store user & token
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);
      setAuthUser(token); // ✅ Replace old `data.token` with `token`

      alert(message || 'Login Successful');
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#0f2027] via-[#203a43] to-[#2c5364] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle,_#ffffff11,_transparent_60%)] animate-pulse bg-repeat opacity-20" />

      <div className="z-10 w-full max-w-md p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 transition-transform animate-fade-in">
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Login to Your Account
        </h2>

        <form className="space-y-5" onSubmit={handleLogin}>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="relative">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <span className="absolute right-3 top-3 text-gray-400">
              <Eye size={18} />
            </span>
          </div>

          {error && (
            <p className="text-red-400 font-semibold text-sm text-center">
              {error}
            </p>
          )}

          <p className="text-xs text-white/70 text-center">
            By logging in, you agree to our{' '}
            <a href="#" className="underline">Terms</a> &{' '}
            <a href="#" className="underline">Privacy Policy</a>.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-purple-700 hover:to-indigo-600 text-white font-bold py-2 px-4 rounded-xl transition-all duration-300 ease-in-out"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <p className="text-sm text-white/80 mt-4 text-center">
            New here? <a href="/signup" className="text-blue-300 underline">Signup</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LogX;
