import { create } from 'zustand';

const useUserStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  isAuthenticated: !!localStorage.getItem('user'),
  
  register: (email, password) => {
    const newUser = {
      id: Date.now(),
      email,
      password,
      profilePhoto: null,
      firstName: '',
      lastName: '',
    };
    localStorage.setItem('user', JSON.stringify(newUser));
    set({ user: newUser, isAuthenticated: true });
  },

  login: (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser && storedUser.email === email && storedUser.password === password) {
      set({ user: storedUser, isAuthenticated: true });
      return true;
    }
    return false;
  },

  updateProfile: (profileData) => {
    set((state) => {
      const updatedUser = { ...state.user, ...profileData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return { user: updatedUser };
    });
  },

  logout: () => {
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false });
  },
}));

export default useUserStore;
