import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService.js';
import { clearToken, getToken, setToken } from '../utils/tokenStorage.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  useEffect(() => {
    const hydrate = async () => {
      const token = getToken();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await authService.me();
        setUser(data.user);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };

    hydrate();
  }, [logout]);

  useEffect(() => {
    window.addEventListener('cloudvault:unauthorized', logout);
    return () => window.removeEventListener('cloudvault:unauthorized', logout);
  }, [logout]);

  const authenticate = useCallback(async (mode, payload) => {
    const data = mode === 'register'
      ? await authService.register(payload)
      : await authService.login(payload);

    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login: (payload) => authenticate('login', payload),
      register: (payload) => authenticate('register', payload),
      logout
    }),
    [authenticate, loading, logout, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
};
