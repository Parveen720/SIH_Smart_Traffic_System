import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true
});

// Cookie-based authentication check (no tokens)
async function checkAuth() {
  try {
    const res = await api.get("/auth/check");
    return res.data; 
  } catch {
    return { authenticated: false };
  }
}

export function RequireAuth({ children }) {
  const [authState, setAuthState] = useState({
    loading: true,
    authenticated: false
  });

  useEffect(() => {
    async function verify() {
      const result = await checkAuth();
      setAuthState({
        loading: false,
        authenticated: result.authenticated
      });
    }
    verify();
  }, []);

  // While waiting for backend response → show loading
  if (authState.loading) {
    return <div className="text-center mt-10 text-lg">Checking authentication...</div>;
  }

  // If not authenticated → redirect to login
  if (!authState.authenticated) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise → allow page load
  return children;
}
