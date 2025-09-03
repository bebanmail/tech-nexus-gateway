import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import LoginForm from './LoginForm';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading, requiresSecondPassword, login } = useAuth();
  const [error, setError] = React.useState<string>('');

  const handleLogin = async (username: string, password: string, secondPassword?: string) => {
    setError('');
    const result = await login(username, password, secondPassword);
    
    if (!result.success) {
      if (result.requiresSecondPassword) {
        // Don't show error for second password requirement
        return;
      }
      setError(result.error || 'Login failed');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-nexus-purple mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} error={error} requiresSecondPassword={requiresSecondPassword} />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
