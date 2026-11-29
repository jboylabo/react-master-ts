import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from './AuthContext';

// 未ログインならログイン画面へ。元の場所は state で渡す
export const RequireAuth: React.FC = () => {
  const { auth } = useAuth();
  const location = useLocation();

  if (!auth) return <Navigate to="/login" state={{ from: location }} replace />;
  return <Outlet />;
};
