# Login & Registration Flow App

A complete authentication flow application built with React, featuring login, registration, account setup, and user profile management with theme support.

## Features

✨ **Authentication Features**
- User Registration with email and password
- User Login with email and password validation
- Account Setup after registration with profile photo, first name, and last name
- Protected routes for authenticated users
- User logout functionality

🎨 **Theme Management**
- Light and Dark mode themes
- Theme toggle in the header
- Persistent theme preference (saved to localStorage)
- Smooth theme transitions

✅ **Form Validation**
- React Hook Form for form validation
- Email validation
- Password strength requirements (uppercase, lowercase, numbers)
- Password confirmation matching
- File size and type validation for profile photos
- Real-time error messages

📁 **Project Structure**
- `/src/pages` - Page components (Login, Register, AccountSetup, Home)
- `/src/components` - Reusable components (Header, ProtectedRoute)
- `/src/store` - Zustand stores (themeStore, userStore)
- `/src/styles` - Global CSS with theme support
- `/public` - Static assets

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Dependencies

- **React**: UI library
- **React DOM**: React rendering library
- **React Router DOM**: Client-side routing
- **React Hook Form**: Form validation
- **Zustand**: State management

## Key Components

### LoginPage
- Email and password validation
- Login error handling
- Redirect to home on successful login
- Link to registration page

### RegisterPage
- Email validation
- Password strength validation (uppercase, lowercase, number)
- Password confirmation matching
- Email uniqueness check
- Redirect to account setup on success

### AccountSetupPage
- Profile photo upload with preview
- First name and last name input
- File validation (size and type)
- Redirect to home after completion

### HomePage
- Display user information
- Show user profile photo
- Logout functionality

### Header Component
- Theme toggle button (Light/Dark mode)
- App branding

## Theme System

The app uses Zustand for theme state management with two themes:

- **Light Mode** - Clean white background with dark text
- **Dark Mode** - Dark background with light text

Themes are persisted in localStorage and applied dynamically to the entire app.

## Data Storage

User data is stored in the browser's localStorage:
- `user` - Contains user profile information including:
  - Email
  - Password
  - First Name
  - Last Name
  - Profile Photo (base64)

_Note: This is for demonstration purposes. In production, use a secure backend API._

## Form Validation Rules

### Login
- Email: Required, valid email format
- Password: Required, minimum 6 characters

### Registration
- Email: Required, valid email format, unique
- Password: Required, minimum 6 characters, must contain uppercase, lowercase, and number
- Confirm Password: Must match password field

### Account Setup
- First Name: Required, 2-50 characters
- Last Name: Required, 2-50 characters
- Profile Photo: Optional, max 5MB, image file only

## Usage Flow

1. **New User:**
   - Click "Create one here" on login page
   - Fill registration form
   - Upload profile photo and complete account setup
   - Redirected to homepage

2. **Existing User:**
   - Login with email and password
   - Redirected to homepage
   - Can toggle theme and logout

3. **Theme Toggle:**
   - Click theme button in header
   - Preference is saved automatically

## Testing Credentials

After registration, use the same email and password to login.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend API integration
- Real email verification
- Password reset functionality
- Social login (Google, GitHub)
- User profile editing
- Two-factor authentication
- Remember me functionality
