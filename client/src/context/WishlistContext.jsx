import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const WishlistContext = createContext(null);
const STORAGE_KEY = 'wishlistProductIds';

export const WishlistProvider = ({ children }) => {
  const [productIds, setProductIds] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(stored) ? stored.filter((item) => item && typeof item === 'object') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productIds));
  }, [productIds]);

  const value = useMemo(() => ({
    wishlistItems: productIds,
    wishlistCount: productIds.length,
    isWishlisted: (id) => productIds.some((product) => String(product.id ?? product._id) === String(id)),
    toggleWishlist: (product) => {
      const id = product?.id ?? product?._id;
      if (id == null) return;
      const key = String(id);
      setProductIds((current) => current.some((item) => String(item.id ?? item._id) === key)
        ? current.filter((item) => String(item.id ?? item._id) !== key)
        : [...current, product]);
    },
    removeFromWishlist: (id) => setProductIds((current) => current.filter((item) => String(item.id ?? item._id) !== String(id))),
  }), [productIds]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
