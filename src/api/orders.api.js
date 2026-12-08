import api from "./axios";

// Customer orders
export const placeOrder = (orderData) =>
  api.post("/orders", orderData);

export const getMyOrders = (params = {}) =>
  api.get("/orders/my", { params });

export const getMyOrderById = (id) =>
  api.get(`/orders/my/${id}`);

export const cancelMyOrder = (id) =>
  api.patch(`/orders/my/${id}/cancel`);

// Admin orders and dashboard
export const getAdminDashboard = () =>
  api.get("/orders/admin/dashboard");

export const getAllActiveCarts = (params = {}) =>
  api.get("/orders/admin/carts", { params });

export const getAllOrders = (params = {}) =>
  api.get("/orders/admin", { params });

export const getOrderByIdAdmin = (id) =>
  api.get(`/orders/admin/${id}`);

export const updateOrderStatus = (id, data) =>
  api.patch(`/orders/admin/${id}/status`, data);
