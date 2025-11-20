import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../utils/auth';

export default function Dashboard() {
  const navigate = useNavigate();
  
  // Log when component mounts
  useEffect(() => {
    console.log('Dashboard component mounted');
    console.log('Token:', localStorage.getItem('token'));
    console.log('User:', localStorage.getItem('username'));
  }, []);

  const [signals, setSignals] = useState({
    'north-straight': 'Green',
    'north-right': 'Green',
    'south-straight': 'Green',
    'south-right': 'Green',
    'east-straight': 'Red',
    'east-right': 'Red',
    'west-straight': 'Red',
    'west-right': 'Red',
  });

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('hi');
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      // Still redirect even if logout fails
      navigate('/login', { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleSignalChange = (name, value) => {
    setSignals({ ...signals, [name]: value });
  };

  const getColorCode = (color) => {
    const colorMap = {
      'Red': '#D32F2F',
      'Yellow': '#FFA000',
      'Green': '#388E3C'
    };
    return colorMap[color] || '#666';
  };

  const getColorHindi = (color) => {
    const colorMap = {
      'Red': 'लाल',
      'Yellow': 'पीला',
      'Green': 'हरा'
    };
    return colorMap[color] || color;
  };

  const SignalControl = ({ direction, label }) => {
    return (
      <div>
        <p className="text-black text-base font-bold mb-2">{label}</p>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-gray-600 w-6 text-center text-2xl">straight</span>
            <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-gray-100 p-1">
              {['Red', 'Yellow', 'Green'].map((color) => (
                <label key={color} className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:shadow-md has-[:checked]:text-white text-gray-600 text-sm font-bold leading-normal transition-all duration-200" style={{
                  backgroundColor: signals[`${direction}-straight`] === color ? getColorCode(color) : 'transparent',
                  color: signals[`${direction}-straight`] === color ? 'white' : '#666'
                }}>
                  <span className="truncate">{getColorHindi(color)}</span>
                  <input 
                    className="invisible w-0" 
                    name={`${direction}-straight`} 
                    type="radio" 
                    value={color}
                    checked={signals[`${direction}-straight`] === color}
                    onChange={(e) => handleSignalChange(e.target.name, e.target.value)}
                  />
                </label>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-gray-600 w-6 text-center text-2xl">turn_right</span>
            <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-gray-100 p-1">
              {['Red', 'Yellow', 'Green'].map((color) => (
                <label key={color} className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:shadow-md has-[:checked]:text-white text-gray-600 text-sm font-bold leading-normal transition-all duration-200" style={{
                  backgroundColor: signals[`${direction}-right`] === color ? getColorCode(color) : 'transparent',
                  color: signals[`${direction}-right`] === color ? 'white' : '#666'
                }}>
                  <span className="truncate">{getColorHindi(color)}</span>
                  <input 
                    className="invisible w-0" 
                    name={`${direction}-right`} 
                    type="radio" 
                    value={color}
                    checked={signals[`${direction}-right`] === color}
                    onChange={(e) => handleSignalChange(e.target.name, e.target.value)}
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-slate-100">
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 bg-white px-6 py-3 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-4 text-black">
            <div className="text-blue-600">
              <span className="material-symbols-outlined text-3xl">traffic</span>
            </div>
            <h2 className="text-black text-xl font-bold leading-tight tracking-[-0.015em]">मार्गदर्शक</h2>
          </div>
          
          <div className="flex flex-1 justify-center items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-gray-600">pin_drop</span>
              <span className="text-black text-base font-medium leading-normal">ट्रिनिटी सर्कल, बेंगलुरु</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-black text-base font-medium leading-normal">सिस्टम स्थिति: <span className="text-green-600 font-bold">ऑनलाइन</span></span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-bold leading-normal tracking-[0.015em] transition-colors">
              <span className="material-symbols-outlined text-lg mr-2">translate</span>
              <span className="truncate">{language === 'hi' ? 'English' : 'हिंदी'}</span>
            </button>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="flex min-w-0 max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-3 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-bold leading-normal tracking-[0.015em] transition-colors">
              <span className="material-symbols-outlined text-lg">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-gray-300 shadow-sm" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBSAlg9faokjLJEyRcNgJMLWR3H6CYM6iBrvYT9cOWvtghPXz1uq2H5kHkKzCv4ilwGyv47p-rWPWdOTX8vERzHP-tWsIvTRbC-9-qN_jc_IduJ4EQo82vUvSJh5yndkxWxi4X9aZ6GF50JgMkwUKJbNJa_hXCxZPHksprNWPdH9wBrdzSpuTOGCs5atw-lvsOAy2spaQdvAGJNuV5wsxVgJ5fcPftrOkJ9nIu7twNvUj2TvHR-SRbhMsqRlpYaINNgKoDVik3mdCJV")'}}></div>
            <button 
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-red-100 hover:bg-red-200 text-red-700 text-sm font-bold leading-normal tracking-[0.015em] transition-colors disabled:opacity-70">
              <span className="material-symbols-outlined text-lg mr-2">logout</span>
              <span className="truncate">{isLoggingOut ? 'Logging out...' : 'Logout'}</span>
            </button>
          </div>
        </header>
        
        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Section - Live View and Signal Control */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Live View Section */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
                  <h3 className="text-black text-lg font-bold leading-tight tracking-[-0.015em]">चौराहे का लाइव दृश्य</h3>
                  <div className="flex items-center gap-2">
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 shadow-sm">
                      <span className="material-symbols-outlined text-lg mr-2">videocam</span>
                      <span className="truncate">लाइव फ़ीड</span>
                    </button>
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200">
                      <span className="material-symbols-outlined text-lg mr-2">schema</span>
                      <span className="truncate">चौराहा आरेख</span>
                    </button>
                  </div>
                </div>
                <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg object-cover shadow-sm" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC9WFpT6irOz2sI5NasibMJnruiPv8_qFBG9OOaanuosjnPOI7Om-pkO5Keyrxhv6CCxccEOa7GS5cgwf3IO1FFhGxslaGIZ7ss2Bx1uNLr1CIUr2385-dwQSA-cvfGF36fRQa5hEgN2YeK1TmuCdphCyN2Z0wRetT-Tm20eqaIkH04ZRfRUQ88ZuGx49tYrbG8YJcECffiGr7qn0gvjd1XZRPhfnpP1rQiFX_LmDGRFpdo96jkHwHpYd4074xaHwSt0RRy82I9Efdd")'}}></div>
              </div>
              
              {/* Manual Signal Control Section */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-center mb-6 flex-wrap gap-2">
                  <h3 className="text-black text-lg font-bold leading-tight tracking-[-0.015em]">मैनुअल सिग्नल नियंत्रण</h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 shadow-sm">
                      <span className="material-symbols-outlined text-lg mr-2">pan_tool</span>
                      <span className="truncate">ऑल रेड</span>
                    </button>
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-600 hover:bg-gray-700 text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 shadow-sm">
                      <span className="material-symbols-outlined text-lg mr-2">model_training</span>
                      <span className="truncate">एआई मॉडल</span>
                    </button>
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-yellow-500 hover:bg-yellow-600 text-black text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 shadow-sm">
                      <span className="material-symbols-outlined text-lg mr-2">flash_on</span>
                      <span className="truncate">ब्लिंकर मोड</span>
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                  <SignalControl direction="north" label="उत्तरी भुजा" />
                  <SignalControl direction="south" label="दक्षिणी भुजा" />
                  <SignalControl direction="east" label="पूर्वी भुजा" />
                  <SignalControl direction="west" label="पश्चिमी भुजा" />
                </div>
              </div>
            </div>
            
            {/* Right Section - Alerts and Metrics */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              {/* Alert Feed */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-black text-lg font-bold leading-tight tracking-[-0.015em] mb-4">अलर्ट फ़ीड</h3>
                <div className="flex flex-col gap-3 max-h-96 overflow-y-auto">
                  <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
                    <span className="material-symbols-outlined text-red-600 mt-0.5 flex-shrink-0">warning</span>
                    <div className="flex flex-col min-w-0">
                      <p className="text-black text-sm font-semibold leading-normal">भीड़ अलर्ट: एमजी रोड</p>
                      <p className="text-gray-600 text-xs font-normal leading-normal">2 मिनट पहले</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition-colors">
                    <span className="material-symbols-outlined text-yellow-600 mt-0.5 flex-shrink-0">hourglass_empty</span>
                    <div className="flex flex-col min-w-0">
                      <p className="text-black text-sm font-semibold leading-normal">उच्च प्रतीक्षा समय: कस्तूरबा रोड</p>
                      <p className="text-gray-600 text-xs font-normal leading-normal">5 मिनट पहले</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                    <span className="material-symbols-outlined text-blue-600 mt-0.5 flex-shrink-0">info</span>
                    <div className="flex flex-col min-w-0">
                      <p className="text-black text-sm font-semibold leading-normal">एआई मॉडल सफलतापूर्वक पुनः कैलिब्रेट किया गया</p>
                      <p className="text-gray-600 text-xs font-normal leading-normal">12 मिनट पहले</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Real-Time Metrics */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-black text-lg font-bold leading-tight tracking-[-0.015em] mb-4">वास्तविक समय मेट्रिक्स</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex flex-col gap-1 rounded-lg p-4 bg-blue-100 border border-blue-300 items-center hover:bg-blue-150 transition-colors">
                    <p className="text-black text-sm font-semibold leading-normal text-center">वाहन गणना</p>
                    <p className="text-blue-900 tracking-tight text-4xl font-black leading-tight">612</p>
                  </div>
                  <div className="flex flex-col gap-1 rounded-lg p-4 bg-orange-100 border border-orange-300 items-center hover:bg-orange-150 transition-colors">
                    <p className="text-black text-sm font-semibold leading-normal text-center">कतार की लंबाई</p>
                    <p className="text-orange-900 tracking-tight text-4xl font-black leading-tight">315मी</p>
                  </div>
                  <div className="flex flex-col col-span-2 gap-1 rounded-lg p-4 bg-yellow-100 border border-yellow-300 items-center hover:bg-yellow-150 transition-colors">
                    <p className="text-black text-sm font-semibold leading-normal text-center">औसत प्रतीक्षा समय</p>
                    <p className="text-yellow-900 tracking-tight text-4xl font-black leading-tight">58से</p>
                  </div>
                </div>
                
                {/* Signal Status */}
                <div className="flex flex-col gap-2 rounded-lg p-4 bg-gray-100 border border-gray-300">
                  <h4 className="text-black text-base font-bold leading-normal text-center">वर्तमान सिग्नल स्थिति</h4>
                  <div className="flex justify-around items-center pt-2">
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-sm font-bold text-gray-700">उ / द</span>
                      <div className="w-12 h-12 rounded-full bg-green-500 border-4 border-green-700 shadow-lg"></div>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-sm font-bold text-gray-700">पू / प</span>
                      <div className="w-12 h-12 rounded-full bg-red-500 border-4 border-red-700 shadow-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}