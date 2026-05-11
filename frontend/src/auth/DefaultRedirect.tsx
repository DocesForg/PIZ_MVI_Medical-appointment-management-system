import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

export function DefaultRedirect() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'PATIENT') return <Navigate to="/my-prescriptions" replace />;
  return <Navigate to="/dashboard" replace />;
}
