import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Load user info and token from localStorage (persist login)
  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem('userInfo');
    return userData ? JSON.parse(userData) : null;
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('userInfo', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
  };
  // Optional: Keep localStorage and user state in sync if localStorage changes externally
  useEffect(() => {
    const handleStorageChange = () => {
      const userData = localStorage.getItem('userInfo');
      setUser(userData ? JSON.parse(userData) : null);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
