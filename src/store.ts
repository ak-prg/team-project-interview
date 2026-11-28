import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './features/cart/cartSlice';
import { loadCart, saveCart } from './features/cart/cart-storage';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: {
    cart: { items: loadCart() },
  },
});

let savedItems = store.getState().cart.items;

store.subscribe(() => {
  const items = store.getState().cart.items;
  if (items === savedItems) return;
  savedItems = items;
  saveCart(items);
});

export type RootState = ReturnType<typeof store.getState>;
