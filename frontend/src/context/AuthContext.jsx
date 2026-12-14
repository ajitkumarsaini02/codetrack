import { createContext, useState, useEffect, useCallback } from "react";
import { authApi } from "../services/api";
import { getStoredToken, getStoredUser, saveAuthSession, saveUserSnapshot, clearAuthSession } from "./authStorage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getStoredToken);
  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    clearAuthSession();
  }, []);

  useEffect(() => {
    let isMounted = true;
    const initAuth = async () => {
      if (!getStoredToken()) {
        if (isMounted) setLoading(false);
        return;
      }
      try {
        const response = await authApi.getMe();
        if (isMounted && response.success && response.data) {
          setUser(response.data);
          saveUserSnapshot(response.data);
        }
      } catch (err) {
        console.warn("Auth token verification failed:", err.message);
        if (isMounted) logout();
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    initAuth();
    return () => {
      isMounted = false;
    };
  }, [logout]);

  const login = async (credentials) => {
    const response = await authApi.login(credentials);
    if (response.success && response.data) {
      const { user: userData, token: authToken } = response.data;
      setToken(authToken);
      setUser(userData);
      saveAuthSession(authToken, userData);
      return userData;
    }
    throw new Error(response.message || "Login failed");
  };

  const register = async (userData) => {
    const response = await authApi.register(userData);
    if (response.success && response.data) {
      const { user: newUser, token: authToken } = response.data;
      setToken(authToken);
      setUser(newUser);
      saveAuthSession(authToken, newUser);
      return newUser;
    }
    throw new Error(response.message || "Registration failed");
  };

  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const merged = { ...prev, ...updates };
      saveUserSnapshot(merged);
      return merged;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated: Boolean(token),
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
