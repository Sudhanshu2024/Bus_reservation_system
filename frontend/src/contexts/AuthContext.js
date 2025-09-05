import React, { createContext, useContext, useState, useEffect } from 'react';
import { authClient } from '../api/client';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
      setIsAuthenticated(true);
      // Set default authorization header
      // interceptor handles Authorization header
    }
    
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const response = await authClient.post('/api/v1/auth/login', {
        username,
        password
      });
      
      const { accessToken, userId, username: userUsername, email, role } = response.data;
      
      // Store token and user data
      localStorage.setItem('token', accessToken);
      localStorage.setItem('user', JSON.stringify({
        id: userId,
        username: userUsername,
        email,
        role
      }));
      
      // Set authorization header
      // interceptor handles Authorization header
      
      // Update state
      setUser({
        id: userId,
        username: userUsername,
        email,
        role
      });
      setIsAuthenticated(true);
      
      return { success: true, role };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authClient.post('/api/v1/auth/register', userData);
      
      const { accessToken, userId, username, email, role } = response.data;
      
      // Store token and user data
      localStorage.setItem('token', accessToken);
      localStorage.setItem('user', JSON.stringify({
        id: userId,
        username,
        email,
        role
      }));
      
      // Set authorization header
      // interceptor handles Authorization header
      
      // Update state
      setUser({
        id: userId,
        username,
        email,
        role
      });
      setIsAuthenticated(true);
      
      return { success: true, role };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    // Clear local storage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Clear authorization header
    // interceptor will no longer attach Authorization for future requests
    
    // Update state
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
