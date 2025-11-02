import axios from 'axios';

const API_URL = 'http://localhost:5000'; // Your backend URL

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important for handling cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Maps frontend role names to backend role values
const roleMap = {
  'User': 'user',
  'Admin': 'admin',
  'Control Room': 'control_room'
};

export const login = async (officialId, password, role) => {
  try {
    // Send exactly what backend expects
    const loginData = {
      official_id: officialId.trim(),
      username: officialId.trim().toLowerCase(), // Backend uses official_id as username
      password: password.trim()
    };
    
    console.log('Making login request to:', `${API_URL}/auth/login`);

    console.log('Attempting login with data:', {
      ...loginData,
      password: '****' // Hide password in logs
    });

    const response = await api.post('/auth/login', loginData);
    console.log('Login response:', response.data);

    // Check if the user's role matches the selected role
    if (roleMap[role] !== response.data.role) {
      throw new Error('Invalid role selected for this user.');
    }

    return {
      msg: response.data.msg,
      role: response.data.role,
      username: response.data.username,
      official_id: response.data.official_id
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
    throw error.response?.data?.msg || 'An error occurred during logout';
  }
};

export const refreshToken = async () => {
  try {
    const response = await api.post('/auth/refresh');
    return response.data;
  } catch (error) {
    throw error.response?.data?.msg || 'Token refresh failed';
  }
};