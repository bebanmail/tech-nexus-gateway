import { useState, useEffect } from 'react';

interface AuthState {
  isAuthenticated: boolean;
  user: string | null;
  isLoading: boolean;
  requiresSecondPassword: boolean;
}

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://yourdomain.com/api' 
  : 'http://localhost:3001/api';

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: true,
    requiresSecondPassword: false,
  });

  // Check if user is already logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('adminToken');
      
      if (token) {
        try {
          const response = await fetch(`${API_BASE_URL}/auth/verify`, {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          });

          if (response.ok) {
            const data = await response.json();
            setAuthState({
              isAuthenticated: true,
              user: data.user,
              isLoading: false,
              requiresSecondPassword: false,
            });
            return;
          } else {
            // Token is invalid, clear it
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
          }
        } catch (error) {
          console.error('Auth verification error:', error);
          localStorage.removeItem('adminToken');
          localStorage.removeItem('adminUser');
        }
      }
      
      setAuthState({
        isAuthenticated: false,
        user: null,
        isLoading: false,
        requiresSecondPassword: false,
      });
    };

    checkAuth();

    // Listen for storage changes (when logout is called from another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'adminToken' || e.key === 'adminUser') {
        checkAuth();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = async (username: string, password: string, secondPassword?: string): Promise<{ success: boolean; error?: string; requiresSecondPassword?: boolean }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password,
          secondPassword,
        }),
      });

      const data = await response.json();

      if (response.status === 429) {
        // Rate limited
        return {
          success: false,
          error: data.error || 'Too many login attempts. Please try again later.',
        };
      }

      if (response.status === 403) {
        // IP blocked
        return {
          success: false,
          error: data.error || 'Access denied from this IP address.',
        };
      }

      if (data.success) {
        // Login successful
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminUser', data.user);
        
        setAuthState({
          isAuthenticated: true,
          user: data.user,
          isLoading: false,
          requiresSecondPassword: false,
        });
        
        return { success: true };
      } else {
        // Login failed or requires second password
        if (data.requiresSecondPassword) {
          setAuthState(prev => ({ ...prev, requiresSecondPassword: true, isLoading: false }));
          return { success: false, requiresSecondPassword: true };
        }
        
        return {
          success: false,
          error: data.error || 'Login failed',
        };
      }
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: 'Network error. Please check your connection.',
      };
    }
  };

  const logout = async () => {
    const token = localStorage.getItem('adminToken');
    
    if (token) {
      try {
        // Call logout endpoint to invalidate session on server
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    
    // Clear local storage
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    
    setAuthState({
      isAuthenticated: false,
      user: null,
      isLoading: false,
      requiresSecondPassword: false,
    });
  };

  return {
    ...authState,
    login,
    logout,
  };
};
