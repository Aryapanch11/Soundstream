import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiHome, FiUpload, FiUser, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { useContext } from 'react';
import AudioContext from '../context/AudioContext';

const Navigation = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { resetAudio } = useContext(AudioContext);

  const handleLogout = () => {
    resetAudio();
    logout();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 z-50">
      <div className="flex justify-around items-center">

        {/* Home */}
        <Link
          to="/"
          className={`flex flex-col items-center ${
            isActive('/') ? 'text-blue-500' : 'text-gray-500'
          }`}
        >
          <FiHome className="text-xl" />
          <span className="text-xs mt-1">Home</span>
        </Link>

        {/* Search */}
        <Link
          to="/search"
          className={`flex flex-col items-center ${
            isActive('/search') ? 'text-blue-500' : 'text-gray-500'
          }`}
        >
          <FiSearch className="text-xl" />
          <span className="text-xs mt-1">Search</span>
        </Link>

        {user ? (
          <>
            {/* Upload */}
            <Link
              to="/upload"
              className={`flex flex-col items-center ${
                isActive('/upload') ? 'text-blue-500' : 'text-gray-500'
              }`}
            >
              <FiUpload className="text-xl" />
              <span className="text-xs mt-1">Upload</span>
            </Link>

            {/* Profile ✅ NEW */}
            <Link
              to="/profile"
              className={`flex flex-col items-center ${
                isActive('/profile') ? 'text-blue-500' : 'text-gray-500'
              }`}
            >
              <FiUser className="text-xl" />
              <span className="text-xs mt-1">Profile</span>
            </Link>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex flex-col items-center text-gray-500 hover:text-blue-500"
            >
              <FiLogOut className="text-xl" />
              <span className="text-xs mt-1">Logout</span>
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className={`flex flex-col items-center ${
              isActive('/login') ? 'text-blue-500' : 'text-gray-500'
            }`}
          >
            <FiUser className="text-xl" />
            <span className="text-xs mt-1">Login</span>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navigation;