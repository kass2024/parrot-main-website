"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { apiService } from "@/lib/api-service";

export type AdminUser = {
  id: string;
  username: string;
  email: string;
  full_name: string;
  role: string;
  last_login?: string;
};

type AdminAuthState = {
  token: string | null;
  user: AdminUser | null;
  ready: boolean;
  login: (username: string, password: string, remember?: boolean) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
  error: string | null;
};

const AdminAuthContext = createContext<AdminAuthState | null>(null);

function readStoredToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

function writeStoredToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("admin_token", token);
  }
}

function clearStoredToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
  }
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = readStoredToken();
    const u = apiService.getUserData();
    setToken(t);
    setUser(u);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !token) {
      setUser(null);
      return;
    }
    
    // Validate token and get user data
    const validateToken = async () => {
      try {
        const userData = apiService.getUserData();
        if (userData) {
          setUser(userData);
        } else {
          // If no user data, clear token
          clearStoredToken();
          setToken(null);
        }
      } catch (error) {
        console.error('Token validation error:', error);
        clearStoredToken();
        setToken(null);
        setUser(null);
      }
    };

    validateToken();
  }, [ready, token]);

  const login = useCallback(async (username: string, password: string, remember?: boolean) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiService.login({ username, password, remember });
      
      if (response.success && response.data) {
        // For now, we'll simulate the user data since the PHP backend returns success
        // In a real implementation, the backend should return user data
        const userData: AdminUser = {
          id: '1',
          username: username,
          email: `${username}@parrotvisa.com`,
          full_name: 'Administrator',
          role: 'admin',
          last_login: new Date().toISOString()
        };

        // Store token and user data
        apiService.setAuthToken('admin_session_token'); // This would be the actual token from backend
        apiService.setUserData(userData);
        setToken('admin_session_token');
        setUser(userData);
      } else {
        setError(response.message || 'Login failed');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setLoading(true);
    
    try {
      await apiService.logoutRequest();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearStoredToken();
      apiService.logout();
      setToken(null);
      setUser(null);
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      ready,
      loading,
      error,
      login,
      logout,
    }),
    [token, user, ready, loading, error, login, logout]
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthState {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }
  return ctx;
}

