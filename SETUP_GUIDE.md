# Project Setup and Running Guide

## Overview
This is a complete login and registration flow application built with React, featuring:
- User authentication (login/register)
- Account setup with profile photo upload
- Persistent user data storage
- Theme system with light/dark modes
- Comprehensive form validation using React Hook Form

## Project Structure

```
Exer6/
├── public/
│   └── index.html              # Main HTML file
├── src/
│   ├── components/
│   │   ├── Header.js           # Header with theme toggle
│   │   └── ProtectedRoute.js   # Route protection component
│   ├── pages/
│   │   ├── LoginPage.js        # Login page
│   │   ├── RegisterPage.js     # Registration page
│   │   ├── AccountSetupPage.js # Account setup after registration
│   │   └── HomePage.js         # Homepage (authenticated users only)
│   ├── store/
│   │   ├── themeStore.js       # Zustand theme state management
│   │   └── userStore.js        # Zustand user state management
│   ├── styles/
│   │   └── App.css             # Global styles with theme support
│   ├── App.js                  # Main app component with routing
│   ├── config.js               # App configuration
│   └── index.js                # React entry point
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore file
├── package.json                # Dependencies and scripts
└── README.md                   # Project documentation
```

## Installation & Running

### Step 1: Install Dependencies
```bash
npm install
```

This will install all required packages:
- react
- react-dom
- react-router-dom
- react-hook-form
- zustand
- react-scripts

### Step 2: Start Development Server
```bash
npm start
```

The application will automatically open in your default browser at `http://localhost:3000`

### Step 3: Access the Application
- **Initial Page**: Login page (`/login`)
- **Registration**: Click "Create one here" link
- **Account Setup**: After successful registration
- **Homepage**: After login or account setup completion

## Features Explained

### 1. Authentication Flow

**Registration Process:**
1. User enters email, password, and confirms password
2. Password validation:
   - Minimum 6 characters
   - Must contain uppercase letter
   - Must contain lowercase letter
   - Must contain number
3. Passwords must match
4. Email must be unique
5. Redirect to account setup page

**Account Setup:**
1. User can upload a profile photo
2. Enter first and last names
3. Data is saved to localStorage
4. Redirect to homepage

**Login Process:**
1. User enters email and password
2. System validates against stored user data
3. Error message if credentials don't match
4. Redirect to homepage on success

### 2. Form Validation

Implemented using **React Hook Form** with validation rules:

**Login Form:**
```javascript
- Email: required, valid email format
- Password: required, minimum 6 characters
```

**Registration Form:**
```javascript
- Email: required, valid email format, unique
- Password: required, minimum 6 characters, uppercase, lowercase, number
- Confirm Password: must match password field
```

**Account Setup Form:**
```javascript
- First Name: required, 2-50 characters
- Last Name: required, 2-50 characters
- Profile Photo: optional, max 5MB, image only
```

### 3. Theme System

Built with **Zustand** state management:

**Features:**
- Toggle between Light and Dark modes
- Persistent theme preference (localStorage)
- Smooth transitions with CSS
- Applied globally to entire application

**How to Use:**
- Click the theme toggle button in the header (🌙 Dark / ☀️ Light)
- Preference is automatically saved
- Theme persists across page reloads

### 4. State Management

**Using Zustand for:**

**themeStore.js:**
- `theme`: Current theme (light/dark)
- `toggleTheme()`: Switch between themes
- `setTheme()`: Set specific theme

**userStore.js:**
- `user`: Current user object
- `isAuthenticated`: Boolean auth status
- `register()`: Create new user
- `login()`: Authenticate user
- `updateProfile()`: Update user info
- `logout()`: Clear user data

## Data Storage

All data is stored in **browser's localStorage**:

**Format:**
```javascript
// User object in localStorage
{
  id: timestamp,
  email: "user@example.com",
  password: "HashedPassword123",
  firstName: "John",
  lastName: "Doe",
  profilePhoto: "base64-image-string"
}

// Theme in localStorage
theme: "light" or "dark"
```

**Security Note:** This is for demonstration. In production, use a secure backend API with proper authentication and password hashing.

## Build for Production

```bash
npm run build
```

Creates an optimized production build in the `build/` folder.

## Available Scripts

```bash
npm start    # Run development server
npm build    # Create production build
npm test     # Run tests
npm eject    # Eject from create-react-app (irreversible)
```

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Port 3000 already in use?
Change the port: `PORT=3001 npm start`

### Theme not persisting?
Check if localStorage is enabled in your browser settings

### Form validation not working?
Ensure React Hook Form is properly imported and hooks are called correctly

### User data not saved after refresh?
LocalStorage might be disabled - check browser settings

## Future Enhancements Ideas

1. **Backend Integration**
   - Connect to a real API
   - Implement proper JWT authentication
   - Secure password hashing

2. **Additional Features**
   - Email verification
   - Password reset functionality
   - Social login (Google, GitHub, Facebook)
   - User profile editing
   - Two-factor authentication
   - Remember me functionality

3. **UI/UX Improvements**
   - Add loading spinners
   - Improve error messages
   - Add success messages
   - Better form styling
   - Mobile optimization

4. **Performance**
   - Code splitting
   - Lazy loading routes
   - Image optimization
   - Caching strategies

## Support

For issues or questions, refer to:
- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [React Hook Form Documentation](https://react-hook-form.com)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
