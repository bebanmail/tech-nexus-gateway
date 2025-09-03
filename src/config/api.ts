// API Configuration for different environments
export const API_CONFIG = {
  development: {
    baseURL: 'http://localhost:3001',
  },
  production: {
    baseURL: import.meta.env.VITE_BACKEND_URL || 'https://your-backend-url.onrender.com',
  }
};

export const getApiConfig = () => {
  const env = import.meta.env.MODE || 'development';
  return API_CONFIG[env as keyof typeof API_CONFIG] || API_CONFIG.development;
};

export const API_BASE_URL = getApiConfig().baseURL;
