// components/Navigation.jsx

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
    resetAudio(); // Reset audio before logout
    logout();     // Then perform logout
  };
  
  // Check active route
  const isActive = (path) => {
    return location.pathname === path;
  };
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2">
      <div className="flex justify-around items-center">
        <Link to="/" className={`flex flex-col items-center ${isActive('/') ? 'text-blue-500' : 'text-gray-500'}`}>
          <FiHome className="text-xl" />
          <span className="text-xs mt-1">Home</span>
        </Link>
        
        <Link to="/search" className={`flex flex-col items-center ${isActive('/search') ? 'text-blue-500' : 'text-gray-500'}`}>
          <FiSearch className="text-xl" />
          <span className="text-xs mt-1">Search</span>
        </Link>
        
        {user ? (
          <>
            <Link to="/upload" className={`flex flex-col items-center ${isActive('/upload') ? 'text-blue-500' : 'text-gray-500'}`}>
              <FiUpload className="text-xl" />
              <span className="text-xs mt-1">Upload</span>
            </Link>
            
            <button 
              onClick={handleLogout}
              className="flex flex-col items-center text-gray-500 hover:text-blue-500"
            >
              <FiLogOut className="text-xl" />
              <span className="text-xs mt-1">Logout</span>
            </button>
          </>
        ) : (
          <Link to="/login" className={`flex flex-col items-center ${isActive('/login') ? 'text-blue-500' : 'text-gray-500'}`}>
            <FiUser className="text-xl" />
            <span className="text-xs mt-1">Login</span>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
