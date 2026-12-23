import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Authmiddleware({ children }) {
  const location = useLocation();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const hasStoredAuth = Boolean(localStorage.getItem('authUser'));

  if (!isAuthenticated && !hasStoredAuth) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
