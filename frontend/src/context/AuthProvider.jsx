import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { authAPI } from '../services/api';
import { AuthContext } from './AuthContext';

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await authAPI.validateToken();
          setUser(response.data);
        } catch (err) {
          console.error('Auth validation error:', err);
          localStorage.removeItem('token');
          navigate('/login');
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, [navigate]);

  const contextValue = {
    user,
    login: async (credentials) => {
      let retries = 3;
      while (retries > 0) {
        try {
          const response = await authAPI.login(credentials);
          // Set token first
          localStorage.setItem('token', response.data.token);
          
          // Then update user state and storage
          const userData = response.data.user;
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
          
          // Navigate last
          navigate('/');
          return response;
        } catch (error) {
          // Clear any partial data on error
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
          
          if (error.code === 'ECONNABORTED' && retries > 1) {
            // If timeout error and retries left, try again
            retries--;
            await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second before retry
            continue;
          }
          throw error;
        }
      }
    },
    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
      navigate('/login');
    },
    loading
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
    </div>;
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}
