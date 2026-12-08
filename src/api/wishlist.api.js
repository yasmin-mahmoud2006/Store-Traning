import api from "./axios";

// User wishlist
export const getMyWishlist = () => api.get("/wishlists/my");

export const addToWishlist = (productId) =>
  api.post(`/wishlists/add/${productId}`);

export const removeFromWishlist = (productId) =>
  api.delete(`/wishlists/remove/${productId}`);

export const clearWishlist = () => api.delete("/wishlists/clear");

// Admin wishlist endpoints
export const getAllWishlists = (params = {}) =>
  api.get("/wishlists/admin/all", { params });

export const getWishlistStats = () => api.get("/wishlists/admin/stats");
