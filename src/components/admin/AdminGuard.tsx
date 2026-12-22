import { Navigate } from 'react-router-dom';

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const isAdmin = localStorage.getItem('yalla30_admin') === 'true';

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}
