import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'USER' | 'ADMIN';
  avatar?: string;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = 'http://localhost:3001';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const isAuthenticated = !!user;

  useEffect(() => {
    const checkAuth = async () => {
      const userId = localStorage.getItem('user_id');
      if (userId === 'demo-user-1') {
        // Restore demo user
        setUser({
          id: 'demo-user-1',
          email: 'demo@example.com',
          firstName: 'Demo',
          lastName: 'User',
          role: 'USER',
          avatar: 'https://ui-avatars.com/api/?name=Demo+User'
        });
      } else {
        localStorage.removeItem('user_id');
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Hardcoded demo credentials
      if (email === 'demo@example.com' && password === 'demo123') {
        const demoUser: User = {
          id: 'demo-user-1',
          email: 'demo@example.com',
          firstName: 'Demo',
          lastName: 'User',
          role: 'USER',
          avatar: 'https://ui-avatars.com/api/?name=Demo+User'
        };
        
        setUser(demoUser);
        localStorage.setItem('user_id', demoUser.id);
        navigate('/');
        return;
      }
      throw new Error('Invalid credentials');
    } catch (error) {
      throw new Error('Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    try {
      // For demo, we'll create a new user with the provided data
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        role: 'USER',
        avatar: `https://ui-avatars.com/api/?name=${data.firstName}+${data.lastName}`
      };
      
      setUser(newUser);
      localStorage.setItem('user_id', newUser.id);
      navigate('/');
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('user_id');
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
