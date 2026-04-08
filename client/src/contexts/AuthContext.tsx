import React, { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  email: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_CREDENTIALS = {
  email: 'admin@lanchao.com',
  password: 'Admin@123456'
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  // Check authentication on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('lanchao_admin_auth');
    if (storedAuth) {
      try {
        const auth = JSON.parse(storedAuth);
        if (auth.email && auth.timestamp && Date.now() - auth.timestamp < 7 * 24 * 60 * 60 * 1000) {
          setIsAuthenticated(true);
          setEmail(auth.email);
        } else {
          localStorage.removeItem('lanchao_admin_auth');
        }
      } catch (error) {
        localStorage.removeItem('lanchao_admin_auth');
      }
    }
  }, []);

  const login = async (inputEmail: string, inputPassword: string) => {
    if (inputEmail === ADMIN_CREDENTIALS.email && inputPassword === ADMIN_CREDENTIALS.password) {
      const authData = {
        email: inputEmail,
        timestamp: Date.now()
      };
      localStorage.setItem('lanchao_admin_auth', JSON.stringify(authData));
      setIsAuthenticated(true);
      setEmail(inputEmail);
    } else {
      throw new Error('Email ou senha incorretos');
    }
  };

  const logout = () => {
    localStorage.removeItem('lanchao_admin_auth');
    setIsAuthenticated(false);
    setEmail(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, email, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
