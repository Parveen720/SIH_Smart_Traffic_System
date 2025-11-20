import axios from "axios";

const API_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // REQUIRED for cookie authentication
  headers: {
    "Content-Type": "application/json",
  },
});

// ------------------------------
// LOGIN (using cookies)
// ------------------------------
export const login = async (officialId, password) => {
  try {
    const loginData = {
      official_id: officialId.trim(),
      password: password.trim(),
    };

    console.log("Making login request to:", `${API_URL}/auth/login`);
    console.log("Attempting login with:", {
      official_id: loginData.official_id,
      password: "****",
    });

    const response = await api.post("/auth/login", loginData);

    console.log("Login response:", response.data);

    // No token handling → cookie stores JWT
    // Store minimal user info (optional)
    localStorage.setItem("user_role", response.data.role);
    localStorage.setItem("username", response.data.username);
    localStorage.setItem("official_id", response.data.official_id);

    return {
      msg: response.data.msg,
      role: response.data.role,
      username: response.data.username,
      official_id: response.data.official_id,
      authenticated: true,
    };
  } catch (error) {
    console.error("Login error details:", error);

    if (error.response?.status === 401) {
      throw new Error(
        "Invalid credentials. Please check your User ID and password."
      );
    }

    throw new Error(error.response?.data?.msg || "Login failed");
  }
};

// ------------------------------
// LOGOUT (backend clears cookie)
// ------------------------------
export const logout = async () => {
  try {
    await api.post("/auth/logout");
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    localStorage.removeItem("user_role");
    localStorage.removeItem("username");
    localStorage.removeItem("official_id");
  }
};

// ------------------------------
// CHECK AUTHENTICATION (cookie validation)
// ------------------------------
export const checkAuth = async () => {
  try {
    const response = await api.get("/auth/check"); // backend verifies JWT cookie

    return {
      authenticated: true,
    };
  } catch (error) {
    return { authenticated: false };
  }
};

// ------------------------------
// refreshToken REMOVED
// (Flask cookie JWT does not need manual refresh from frontend)
// ------------------------------
