import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'customer' | 'chef' | 'admin';
  city?: string;
  phone?: string;
  age?: number;
  ageGroup?: 'childhood' | 'teenagers' | 'youth' | 'middle_age' | 'senior';
  cateringName?: string;
  specialty?: string;
  experience?: string;
  areas?: string;
  certificationPdfUrl?: string;
  avatar?: string;
  favorites?: string[];
  favoriteChefs?: string[];
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<User>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.loading = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    addToFavorites: (state, action: PayloadAction<string>) => {
      if (state.user) {
        const favorites = state.user.favorites || [];
        if (!favorites.includes(action.payload)) {
          state.user.favorites = [...favorites, action.payload];
        }
      }
    },
    removeFromFavorites: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.favorites = (state.user.favorites || []).filter(id => id !== action.payload);
      }
    },
    addToFavoriteChefs: (state, action: PayloadAction<string>) => {
      if (state.user) {
        const favoriteChefs = state.user.favoriteChefs || [];
        if (!favoriteChefs.includes(action.payload)) {
          state.user.favoriteChefs = [...favoriteChefs, action.payload];
        }
      }
    },
    removeFromFavoriteChefs: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.favoriteChefs = (state.user.favoriteChefs || []).filter(id => id !== action.payload);
      }
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  clearError,
  updateProfile,
  addToFavorites,
  removeFromFavorites,
  addToFavoriteChefs,
  removeFromFavoriteChefs,
} = authSlice.actions;

export default authSlice.reducer;