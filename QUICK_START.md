# 🚀 Quick Start Guide

## First Time Setup (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```
This installs React, React Router, React Hook Form, Zustand, and other dependencies.

### Step 2: Start the App
```bash
npm start
```
The app will automatically open in your browser at `http://localhost:3000`

### Step 3: Test the App

**Option A: Create New Account**
1. Click "Create one here" on the login page
2. Enter an email (e.g., test@example.com)
3. Enter a password (must have uppercase, lowercase, and number)
4. Confirm password
5. Click "Create Account"
6. Upload a profile photo (optional)
7. Enter first and last name
8. Click "Complete Setup"
9. You're now logged in! 🎉

**Option B: Use Demo Account**
After creating an account in Step A, use those credentials to test login:
1. From homepage, click "Logout"
2. Enter the same email and password
3. Click "Sign In"

### Step 4: Test Theme
- Click the theme button in the header (🌙 Dark or ☀️ Light)
- The theme changes immediately
- Your preference is saved automatically

---

## File Organization Quick Reference

```
📁 src/
├── 📁 pages/          ← Login, Register, Account Setup, Home pages
├── 📁 components/     ← Reusable Header and Protected Route components
├── 📁 store/          ← Theme and User state management (Zustand)
├── 📁 styles/         ← CSS with light/dark theme support
├── App.js             ← Routing setup
└── index.js           ← Entry point
```

---

## Common Tasks

### Change Theme Colors
Edit `src/styles/App.css`:
```css
/* Light theme colors - around line 15 */
body.light {
  background-color: #f5f5f5;  /* Change background */
  color: #333;                 /* Change text color */
}

/* Dark theme colors - around line 19 */
body.dark {
  background-color: #1a1a1a;  /* Change background */
  color: #f0f0f0;              /* Change text color */
}
```

### Add New Form Field
Edit the relevant page (e.g., `RegisterPage.js`):
```javascript
// 1. Add to useForm defaultValues
defaultValues: {
  email: '',
  password: '',
  newField: '',  // Add here
}

// 2. Add validation in register()
{...register('newField', {
  required: 'Field is required'
})}

// 3. Add HTML input
<input {...register('newField')} />
```

### Modify Validation Rules
Edit `src/config.js`:
```javascript
validationRules: {
  passwordMinLength: 6,      // Change minimum password length
  firstNameMinLength: 2,     // Change minimum name length
  firstNameMaxLength: 50,    // Change maximum name length
}
```

---

## Testing Scenarios

### Scenario 1: New User Registration
```
Email: mary@example.com
Password: Secure123
Confirm: Secure123
First Name: Mary
Last Name: Smith
Profile Photo: (optional)
```

### Scenario 2: Login Error Testing
```
Try wrong password → Error message appears
Try wrong email → Error message appears
```

### Scenario 3: Validation Testing
- Try password without uppercase → Error
- Try password with less than 6 chars → Error
- Try mismatched passwords → Error
- Try invalid email → Error

---

## Troubleshooting

### Port 3000 Already in Use?
```bash
# Use a different port
PORT=3001 npm start
```

### Dependencies Not Installing?
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### localStorage Issues?
- Check if incognito/private mode is causing issues
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Check browser console for errors (F12)

### Theme Not Changing?
- Hard refresh browser (Ctrl+F5 or Cmd+Shift+R)
- Check if localStorage is enabled in browser

---

## Project Features at a Glance

✅ **Login Page**
- Email input with validation
- Password input with validation
- Login error handling
- Link to registration

✅ **Registration Page**
- Email uniqueness validation
- Password strength validation
- Password confirmation matching
- Link to login

✅ **Account Setup Page**
- Profile photo upload with preview
- First name input
- Last name input
- File validation

✅ **Homepage**
- Display user information
- Show profile photo
- Logout button

✅ **Theme System**
- Light mode (default)
- Dark mode
- Toggle in header
- Persistent preference

✅ **Form Validation** (React Hook Form)
- Real-time validation
- Clear error messages
- Password strength requirements
- Email validation
- File upload validation

---

## Architecture Overview

### Data Flow
```
User Input
   ↓
React Hook Form (Validation)
   ↓
Zustand Store (State)
   ↓
localStorage (Persistence)
   ↓
Component Update
   ↓
UI Render
```

### Authentication Flow
```
Login/Register → Validate → Store in localStorage → Set isAuthenticated
                                                           ↓
                                                   Protected Route Check
                                                           ↓
                                                    Allow/Redirect
```

---

## Available npm Scripts

```bash
npm start    # Start development server (http://localhost:3000)
npm build    # Create production build
npm test     # Run tests
npm eject    # Eject from create-react-app (⚠️ irreversible)
```

---

## Key Dependencies

| Package | Purpose |
|---------|---------|
| react | UI library |
| react-dom | React rendering |
| react-router-dom | Client routing |
| react-hook-form | Form validation |
| zustand | State management |

---

## Documentation Files

- **README.md** - Project overview and features
- **SETUP_GUIDE.md** - Detailed setup and configuration
- **PROJECT_SUMMARY.md** - File and feature breakdown
- **FILE_STRUCTURE.md** - Complete file listing
- **QUICK_START.md** - This file (quick reference)

---

## Next Steps After Initial Setup

1. ✅ Run `npm install`
2. ✅ Run `npm start`
3. ✅ Test registration flow
4. ✅ Test login flow
5. ✅ Test theme switching
6. ✅ Explore the code structure
7. ✅ Read PROJECT_SUMMARY.md for deeper understanding
8. (Optional) Customize colors and styling in App.css

---

## Production Deployment

Before deploying to production:

1. **Add Backend API** (replace localStorage)
   - User registration endpoint
   - User login endpoint
   - User profile update endpoint

2. **Add Environment Variables**
   - Copy .env.example to .env
   - Add your API URL

3. **Security Improvements**
   - Add HTTPS
   - Implement proper password hashing
   - Add JWT tokens
   - Add CORS protection
   - Add rate limiting

4. **Build and Deploy**
   ```bash
   npm run build
   # Deploy the build/ folder to your hosting service
   ```

---

## Need Help?

- Read the documentation files
- Check browser console (F12) for errors
- Review the code comments
- Refer to official docs:
  - [React Docs](https://react.dev)
  - [React Router Docs](https://reactrouter.com)
  - [React Hook Form Docs](https://react-hook-form.com)
  - [Zustand Docs](https://github.com/pmndrs/zustand)

---

**Enjoy your Login & Registration Flow Application! 🎉**
