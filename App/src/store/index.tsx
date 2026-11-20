import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import React from 'react';

type CartLine = { id: string; name: string; price: number; image?: string; quantity: number };
const slice = createSlice({
  name: 'shop', initialState: { phone: '', cart: [] as CartLine[], wishlist: [] as Omit<CartLine, 'quantity'>[], token: '', user: null as any },
  reducers: {
    setPhone(state, action: PayloadAction<string>) { state.phone = action.payload; },
    setSession(state, action: PayloadAction<{ token: string; user: any }>) { state.token = action.payload.token; state.user = action.payload.user; },
    clearSession(state) { state.token = ''; state.user = null; state.cart = []; },
    addToCart(state, action: PayloadAction<Omit<CartLine, 'quantity'>>) {
      const line = state.cart.find((item) => item.id === action.payload.id);
      if (line) line.quantity += 1; else state.cart.push({ ...action.payload, quantity: 1 });
    },
    decrementCart(state, action: PayloadAction<string>) { const line = state.cart.find((item) => item.id === action.payload); if (line && line.quantity > 1) line.quantity -= 1; },
    removeFromCart(state, action: PayloadAction<string>) { state.cart = state.cart.filter((item) => item.id !== action.payload); },
    clearCart(state) { state.cart = []; },
    removeFromWishlist(state, action: PayloadAction<string>) { state.wishlist = state.wishlist.filter((item) => item.id !== action.payload); },
    toggleWishlist(state, action: PayloadAction<Omit<CartLine, 'quantity'>>) { const index = state.wishlist.findIndex((item) => item.id === action.payload.id); if (index >= 0) state.wishlist.splice(index, 1); else state.wishlist.push(action.payload); },
  },
});
export const { setPhone, setSession, clearSession, addToCart, decrementCart, removeFromCart, clearCart, removeFromWishlist, toggleWishlist } = slice.actions;
export const store = configureStore({ reducer: { shop: slice.reducer } });
export type RootState = ReturnType<typeof store.getState>;
export function StoreProvider({ children }: React.PropsWithChildren) { return <Provider store={store}>{children}</Provider>; }
