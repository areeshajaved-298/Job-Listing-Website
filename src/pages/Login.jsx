import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.redirectTo || '/';

  const handleSubmit = (e) => {
    e.preventDefault();
    login();
    navigate(redirectTo);
  };

  return (
    <div className="min-h-screen bg-[#f8f9f4] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-[#1f2937] mb-6 text-center">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#808000] transition"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#808000] transition"
            required
          />

          <button
            type="submit"
            className="w-full bg-[#808000] hover:bg-[#5f6f00] text-white font-medium py-3 rounded-lg transition"
          >
            Login
          </button>
        </form>

        <p className="text-gray-600 text-center mt-4">
          Don't have an account?{' '}
          <a href="/signup" className="text-[#808000] font-medium hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;