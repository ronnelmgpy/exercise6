// Application configuration
export const APP_CONFIG = {
  appName: 'Auth App',
  apiUrl: process.env.REACT_APP_API_URL || 'http://localhost:3000',
  imageUploadMaxSize: 5 * 1024 * 1024, // 5MB
  imageUploadAccept: 'image/*',
  validationRules: {
    passwordMinLength: 6,
    firstNameMinLength: 2,
    firstNameMaxLength: 50,
    lastNameMinLength: 2,
    lastNameMaxLength: 50,
  },
};

export const THEME_OPTIONS = {
  light: 'light',
  dark: 'dark',
};

export const ROUTES = {
  login: '/login',
  register: '/register',
  accountSetup: '/account-setup',
  home: '/home',
};
