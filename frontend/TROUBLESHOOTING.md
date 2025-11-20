# Frontend Troubleshooting Guide

## Issue: Dashboard Not Showing After Login

### Debug Steps:

1. **Check Browser Console (F12 → Console tab)**
   - Look for any error messages
   - Check if "Making login request to: http://localhost:5000/api/auth/login" appears
   - Look for "Login response received:" message

2. **Check Local Storage**
   - Open DevTools → Application → Local Storage → http://localhost:3000
   - After login, you should see:
     - `token` - should have a value
     - `user_role` - should be "admin", "control_room", or "user"
     - `username` - should show the user's name
     - `official_id` - should show the official ID

3. **Verify Backend is Running**
   - Backend should be running at `http://localhost:5000`
   - Check if you can access http://localhost:5000/api/auth/login in browser
   - You should get a 405 error (method not allowed) which means server is running

4. **Check Network Tab**
   - Open DevTools → Network tab
   - Try login
   - Look for the `/api/auth/login` request
   - Check:
     - Status code (should be 200 for success)
     - Response body (should contain token)

### Common Issues and Solutions:

#### Issue 1: "Cannot POST /api/auth/login"
**Cause:** Backend not running
**Solution:** Start backend server (Flask) on port 5000

#### Issue 2: Token stored but dashboard not showing
**Cause:** React routing issue
**Solution:** 
- Clear browser cache (Ctrl+Shift+Delete)
- Clear Local Storage (DevTools → Application → Local Storage → Right click → Clear All)
- Refresh page

#### Issue 3: Login successful but redirects back to login
**Cause:** Token not being stored or auth check failing
**Solution:**
- Check browser console for errors
- Verify API response contains `token` field
- Check localStorage has token after login

### What Should Happen:

1. User enters credentials and clicks Login
2. Frontend sends POST to `http://localhost:5000/api/auth/login`
3. Backend returns: `{ msg: "LOGIN_SUCCESS", token: "...", role: "...", username: "...", official_id: "..." }`
4. Frontend stores token in localStorage
5. Frontend navigates to `/dashboard`
6. RequireAuth component checks localStorage for token
7. If token exists, Dashboard component renders
8. If token doesn't exist, redirect back to login

### Quick Test:

Open browser console and run:
```javascript
// Check if token is stored
console.log('Token:', localStorage.getItem('token'));

// Check auth status
console.log('Is Authenticated:', localStorage.getItem('token') !== null);

// Clear and test login flow
localStorage.clear();
```

### Frontend Ports:
- React dev server: `http://localhost:5173` (Vite) or `http://localhost:3000` (Create React App)
- Make sure to access from correct port

### Backend Port:
- Flask API: `http://localhost:5000`
- API endpoint: `http://localhost:5000/api/auth/login`
