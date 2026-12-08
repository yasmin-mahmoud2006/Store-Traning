import api from "./axios";

// Public: get reviews for a product
export const getProductReviews = (productId) =>
  api.get(`/products/${productId}/reviews`);

// Authenticated: add one review for a product
export const addProductReview = (productId, reviewData) =>
  api.post(`/products/${productId}/reviews`, reviewData);

// Review owner or admin: delete a review
export const deleteProductReview = (productId, reviewId) =>
  api.delete(`/products/${productId}/reviews/${reviewId}`);
