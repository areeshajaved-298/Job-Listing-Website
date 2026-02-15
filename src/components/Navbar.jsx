import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    logout();

    window.location.href = '/';
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-6 md:px-10 py-4 flex justify-between items-center">

        <Link to="/" className="flex items-center space-x-2 text-[#1f2937] font-bold text-2xl">
          <div className="bg-[#808000] text-white rounded-full w-8 h-8 flex items-center justify-center">J</div>
          <span>JobPortal</span>
        </Link>

        <div className="flex items-center space-x-4">
          <Link
            to="/"
            className="text-[#1f2937] hover:text-[#5f6f00] font-medium transition"
          >
            Home
          </Link>

          {isLoggedIn && (
            <Link
              to="/my-applications"
              className="text-[#1f2937] hover:text-[#5f6f00] font-medium transition"
            >
              My Applications
            </Link>
          )}

          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg border border-[#808000] text-[#808000] hover:bg-[#808000]/10 transition font-medium"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-lg bg-[#808000] text-white hover:bg-[#5f6f00] transition font-medium"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-[#808000] text-white hover:bg-[#5f6f00] transition font-medium"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;