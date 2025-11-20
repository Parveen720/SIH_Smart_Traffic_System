import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Your backend URL

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important for handling cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

export const login = async (officialId, password) => {
  try {
    // Send exactly what backend expects
    const loginData = {
      official_id: officialId.trim(),
      password: password.trim()
    };
    
    console.log('Making login request to:', `${API_URL}/auth/login`);

    console.log('Attempting login with data:', {
      ...loginData,
      password: '****' // Hide password in logs
    });

    const response = await api.post('/auth/login', loginData);
    console.log('Login response:', response.data);

    // Store token in localStorage
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user_role', response.data.role);
      localStorage.setItem('username', response.data.username);
      localStorage.setItem('official_id', response.data.official_id);
    }

    return {
      msg: response.data.msg,
      role: response.data.role,
      username: response.data.username,
      official_id: response.data.official_id,
      token: response.data.token
    };
  } catch (error) {
    console.error('Login error details:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message
    });
    console.error('Login error:', {
      status: error.response?.status,
      message: error.response?.data?.msg || error.message,
      error: error
    });
    
    if (error.response?.status === 401) {
      throw new Error('Invalid credentials. Please check your User ID and password.');
    }
    throw error.response?.data?.msg || error.message || 'An error occurred during login.';
  }
};

export const logout = async () => {
  try {
    await api.post('/auth/logout');
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    // Clear localStorage regardless of API response
    localStorage.removeItem('token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('username');
    localStorage.removeItem('official_id');
  }
};

export const refreshToken = async () => {
  try {
    const response = await api.post('/auth/refresh');
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  } catch (error) {
    // If refresh fails, clear auth
    localStorage.removeItem('token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('username');
    localStorage.removeItem('official_id');
    throw error.response?.data?.msg || 'Token refresh failed';
  }
};