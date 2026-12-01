import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Provider } from 'react-redux';
import React, { createContext, useEffect, useState } from 'react';

const SESSION_STORAGE_KEY = 'shopstick-session';

type CartLine = { id: string; name: string; price: number; image?: string; quantity: number };
const slice = createSlice({
  name: 'shop', initialState: { phone: '', cart: [] as CartLine[], wishlist: [] as Omit<CartLine, 'quantity'>[], token: '', user: null as any },
  reducers: {
    setPhone(state, action: PayloadAction<string>) { state.phone = action.payload; },
    setSession(state, action: PayloadAction<{ token: string; user: any }>) { state.token = action.payload.token; state.user = action.payload.user; },
    restoreSession(state, action: PayloadAction<{ token: string; user: any } | null>) {
      state.token = action.payload?.token || '';
      state.user = action.payload?.user || null;
    },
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
export const { setPhone, setSession, restoreSession, clearSession, addToCart, decrementCart, removeFromCart, clearCart, removeFromWishlist, toggleWishlist } = slice.actions;
export const store = configureStore({ reducer: { shop: slice.reducer } });

let persistenceQueue = Promise.resolve();
let lastPersistedSession: string | null | undefined;
store.subscribe(() => {
  const { token, user } = store.getState().shop;
  const safeUser = user ? {
    _id: user._id,
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
  } : null;
  const savedSession = token ? JSON.stringify({ token, user: safeUser }) : null;
  if (savedSession === lastPersistedSession) return;
  lastPersistedSession = savedSession;
  persistenceQueue = persistenceQueue
    .then(() => savedSession
      ? AsyncStorage.setItem(SESSION_STORAGE_KEY, savedSession)
      : AsyncStorage.removeItem(SESSION_STORAGE_KEY))
    .catch(() => undefined);
});

export type RootState = ReturnType<typeof store.getState>;
export const SessionReadyContext = createContext(false);

export function StoreProvider({ children }: React.PropsWithChildren) {
  const [sessionLoaded, setSessionLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    const startupTimeout = setTimeout(() => {
      if (mounted) setSessionLoaded(true);
    }, 3000);

    AsyncStorage.getItem(SESSION_STORAGE_KEY)
      .then((saved) => {
        if (!saved) return;
        const session = JSON.parse(saved);
        if (typeof session?.token === 'string' && session.token) {
          store.dispatch(restoreSession({ token: session.token, user: session.user || null }));
        }
      })
      .catch(() => AsyncStorage.removeItem(SESSION_STORAGE_KEY))
      .finally(() => {
        clearTimeout(startupTimeout);
        if (mounted) setSessionLoaded(true);
      });

    return () => { mounted = false; clearTimeout(startupTimeout); };
  }, []);

  return <SessionReadyContext.Provider value={sessionLoaded}><Provider store={store}>{children}</Provider></SessionReadyContext.Provider>;
}
