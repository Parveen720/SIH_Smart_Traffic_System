import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { login } from '../utils/auth';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [formData, setFormData] = useState({
    role: 'User',
    officialId: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Clear error when form data changes
  useEffect(() => {
    if (error) setError('');
  }, [formData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Basic validation
    if (!formData.officialId.trim() || !formData.password.trim()) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      console.log('Attempting login with:', {
        officialId: formData.officialId,
        role: formData.role
      });

      const response = await login(formData.officialId, formData.password, formData.role);
      console.log('Login response received:', response);
      
      if (response.msg === 'LOGIN_SUCCESS') {
        // Navigate based on role
        const roleRoutes = {
          'admin': '/admin/dashboard',
          'control_room': '/control-room/dashboard',
          'user': '/dashboard'
        };
        
        const destination = roleRoutes[response.role] || '/dashboard';
        console.log('Navigation to:', destination);
        navigate(destination, { replace: true });
      } else {
        throw new Error('Login failed: ' + (response.msg || 'Unknown error'));
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'An error occurred during login. Please try again.');
      setFormData(prev => ({ ...prev, password: '' })); // Clear password on error
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="flex flex-1">
          <div className="flex w-full min-h-screen">
            <div className="relative hidden lg:flex w-2/5 flex-col items-center justify-center bg-cover bg-center p-12 text-white" 
                 style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDH0yRwVVwxeoIV0xaGwlqGsGPdueVZAOuhRvXUz-Xi-rxOxW-jWtbIvI_vMkQKbTJQYkWRYDhsnmo9ua0Vr1DzeXfl7JDWNIZ43_9WkbnUNR5zKFys4YEUhbSBpqb1XgG-Uq68J72w0ay1XvtIviNIfXieNfZY8TXgyfUxp0HzAuA8nLS_nhZEFgjTsHD_VzkkNTDrscTuGSoz1yQDzUfCtlZHg30H-Yb6Jxf8BYXr_NVhD2pKSfiX8CEeKi2t28n0TO8CUXqvQ0z3')"}}>
              <div className="absolute inset-0 bg-primary/80"></div>
              <div className="relative z-10 flex flex-col items-center text-center gap-6">
                <img 
                  className="h-24 w-auto filter invert brightness-0" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTEIMxgwFgEVzU_jmf6a6AHi7M6EqfmaqLuxMAiU3tHIIr3POu298DbxVUcsczE_CU9WoqiDoU-aEmIMxweD3ZaQuSg7faCRhlgh2HB-R_f70EfrzgBMxwLVL5h_p4GnG7dnPyLpITK1JozUeYZ6oweuZCLirehk3x4X1eA-JIv3OWqUuznYVqYoKnwXnlpdr4Sp1Qfkx6omGIlYt6T3d77i7h-ST72Vs1lP2tQBwgB9F0MXYlLj58HId4VuaKnyxbGUgzTmIWl0hZ"
                  data-alt="Emblem of India, the Ashoka Chakra" 
                />
                <div className="flex flex-col gap-2">
                  <h1 className="text-4xl font-black tracking-tight">Jaipur Traffic Police</h1>
                  <p className="text-lg font-medium opacity-90">Securing Our Streets</p>
                </div>
              </div>
            </div>
            <div className="flex w-full lg:w-3/5 flex-col items-center justify-center bg-white dark:bg-[#182635] p-6 sm:p-12">
              <div className="w-full max-w-md space-y-8">
                <div>
                  <h2 className="text-4xl font-black text-text-light dark:text-text-dark">Sign In</h2>
                  <p className="mt-2 text-base text-gray-500 dark:text-gray-400">Please select your role and enter your credentials.</p>
                </div>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {error && (
                    <div className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-900/30 dark:text-red-400 rounded-lg">
                      {error}
                    </div>
                  )}
                  <div className="flex h-12 w-full items-center justify-center rounded-lg bg-background-light dark:bg-background-dark p-1.5">
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-white has-[:checked]:dark:bg-primary/30 has-[:checked]:shadow-sm has-[:checked]:text-primary dark:has-[:checked]:text-white text-gray-500 dark:text-gray-400 text-sm font-bold leading-normal transition-all duration-200">
                      <span className="truncate">User</span>
                      <input 
                        checked={formData.role === 'User'} 
                        onChange={handleInputChange} 
                        className="invisible w-0" 
                        name="role" 
                        type="radio" 
                        value="User"
                      />
                    </label>
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-white has-[:checked]:dark:bg-primary/30 has-[:checked]:shadow-sm has-[:checked]:text-primary dark:has-[:checked]:text-white text-gray-500 dark:text-gray-400 text-sm font-bold leading-normal transition-all duration-200">
                      <span className="truncate">Admin</span>
                      <input 
                        checked={formData.role === 'Admin'} 
                        onChange={handleInputChange} 
                        className="invisible w-0" 
                        name="role" 
                        type="radio" 
                        value="Admin"
                      />
                    </label>
                    <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-white has-[:checked]:dark:bg-primary/30 has-[:checked]:shadow-sm has-[:checked]:text-primary dark:has-[:checked]:text-white text-gray-500 dark:text-gray-400 text-sm font-bold leading-normal transition-all duration-200">
                      <span className="truncate">Control Room</span>
                      <input 
                        checked={formData.role === 'Control Room'} 
                        onChange={handleInputChange} 
                        className="invisible w-0" 
                        name="role" 
                        type="radio" 
                        value="Control Room"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-text-light dark:text-text-dark text-sm font-medium leading-normal pb-2">User ID / Badge Number</p>
                    <input 
                      name="officialId"
                      value={formData.officialId}
                      onChange={handleInputChange}
                      required
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-white dark:bg-background-dark h-12 placeholder:text-gray-400 px-4 text-base font-normal leading-normal" 
                      placeholder="Enter your User ID or Badge Number"
                    />
                  </label>
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-text-light dark:text-text-dark text-sm font-medium leading-normal pb-2">Password</p>
                    <div className="flex w-full flex-1 items-stretch rounded-lg">
                      <input 
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-white dark:bg-background-dark h-12 placeholder:text-gray-400 px-4 pr-2 text-base font-normal leading-normal border-r-0 focus:z-10" 
                        type={passwordVisible ? "text" : "password"} 
                        placeholder="Enter your password"
                      />
                      <button 
                        className="flex items-center justify-center px-4 rounded-r-lg border border-l-0 border-border-light dark:border-border-dark bg-white dark:bg-background-dark text-gray-500 dark:text-gray-400 hover:bg-background-light dark:hover:bg-opacity-50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:z-10" 
                        type="button"
                        onClick={() => setPasswordVisible(!passwordVisible)}
                      >
                        <span className="material-symbols-outlined">
                          {passwordVisible ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </label>
                  <div className="flex items-center justify-start text-sm">
                    <a className="font-medium text-primary hover:text-primary/80" href="#">Forgot Password?</a>
                  </div>
                  <button 
                    type="submit"
                    disabled={loading}
                    className={`flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-white hover:text-primary hover:ring-2 hover:ring-primary focus:outline-none focus:ring-4 focus:ring-primary/30 transition-all duration-300 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    <span className="truncate">{loading ? 'Logging in...' : 'Login'}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}