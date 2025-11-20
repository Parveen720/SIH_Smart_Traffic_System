import { Navigate } from 'react-router-dom';

// Check if user is authenticated
const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  console.log('Auth check - Token exists:', !!token);
  return token !== null && token !== '';
};

export function RequireAuth({ children }) {
  const authenticated = isAuthenticated();
  
  if (!authenticated) {
    console.log('User not authenticated, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  console.log('User authenticated, rendering dashboard');
  return children;
}