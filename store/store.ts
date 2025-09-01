import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/auth-slice';
import languageSlice from './slices/language-slice';
import chatSlice from './slices/chat-slice';
import dishSlice from './slices/dish-slice';
import cartSlice from './slices/cart-slice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    language: languageSlice,
    chat: chatSlice,
    dishes: dishSlice,
    cart: cartSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;