import { Navigate } from 'react-router-dom';

// Placeholder auth check - replace with your actual auth logic
const isAuthenticated = () => {
  return localStorage.getItem('token') !== null;
};

export function RequireAuth({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return children;
}