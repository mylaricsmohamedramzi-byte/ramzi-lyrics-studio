import { Navigate, Outlet } from 'react-router-dom';
import { useGuestAuth } from '@/hooks/useGuestAuth';
import { useAdminRole } from '@/hooks/useAdminRole';

export default function ProtectedRoute() {
  const { user, profile, loading } = useGuestAuth();
  const { isAdmin, loading: roleLoading } = useAdminRole();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  if (loading || roleLoading) return null;

  if (!user || ((!isLoggedIn || !profile) && !isAdmin)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
