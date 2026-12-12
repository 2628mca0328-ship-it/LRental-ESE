import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem('lrental_token')) {
      setLoading(false);
      return;
    }
    api('/auth/me')
      .then(({ user: currentUser }) => setUser(currentUser))
      .catch(() => {
        localStorage.removeItem('lrental_token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const signIn = useCallback(async (credentials) => {
    const result = await api('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    localStorage.setItem('lrental_token', result.token);
    setUser(result.user);
    return result.user;
  }, []);

  const register = useCallback(async (details) => {
    return api('/auth/register', {
      method: 'POST',
      body: JSON.stringify(details),
    });
  }, []);

  const setupAdmin = useCallback(async (details) => {
    return api('/auth/register-admin', {
      method: 'POST',
      body: JSON.stringify(details),
    });
  }, []);

  const registerAdmin = useCallback(async (details) => {
    return api('/admin/admins', {
      method: 'POST',
      body: JSON.stringify(details),
    });
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem('lrental_token');
    setUser(null);
  }, []);

  const updateUser = useCallback((updates) => {
    setUser((current) => current ? { ...current, ...updates } : current);
  }, []);

  const value = useMemo(() => ({ user, loading, signIn, register, setupAdmin, registerAdmin, signOut, updateUser }), [user, loading, signIn, register, setupAdmin, registerAdmin, signOut, updateUser]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
