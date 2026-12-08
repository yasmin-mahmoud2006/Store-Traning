import api from "./axios";

// Public: get products with pagination and filters
export const getProducts = (params = {}) =>
  api.get("/products", { params });

// Public: advanced product search
export const searchProducts = (params = {}) =>
  api.get("/products/search", { params });

// Public: get one product by ID
export const getProductById = (id) =>
  api.get(`/products/${id}`);

// Admin: create product (send FormData for images)
export const createProduct = (formData) =>
  api.post("/products", formData);

// Admin: update product (send FormData when uploading/deleting images)
export const updateProduct = (id, formData) =>
  api.patch(`/products/update/${id}`, formData);

// Admin: delete product
export const deleteProduct = (id) =>
  api.delete(`/products/${id}`);
