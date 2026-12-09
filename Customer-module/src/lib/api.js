const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: { ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }), ...options.headers },
    body: options.body && !(options.body instanceof FormData) && typeof options.body !== "string" ? JSON.stringify(options.body) : options.body,
    cache: "no-store"
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || "Something went wrong. Please try again.");
  return result;
}

export const customerApi = {
  register: data => apiRequest("/api/registerCustomer", { method: "POST", body: data }),
  contact: data => apiRequest("/api/contact", { method: "POST", body: data }),
  login: data => apiRequest("/api/loginCustomer", { method: "POST", body: data }),
  logout: () => apiRequest("/api/customer/logout", { method: "POST" }),
  forgotPassword: email => apiRequest("/api/customer/forgot-password", { method: "POST", body: { email } }),
  resetPassword: data => apiRequest("/api/customer/reset-password", { method: "POST", body: data }),
  createBooking: data => apiRequest("/api/createBooking", { method: "POST", body: data }),
  profile: () => apiRequest("/api/customer/profile"),
  updateProfile: data => apiRequest("/api/customer/profile", { method: "PUT", body: data }),
  addresses: () => apiRequest("/api/customer/addresses"),
  addAddress: data => apiRequest("/api/customer/addresses", { method: "POST", body: data }),
  updateAddress: (id, data) => apiRequest(`/api/customer/addresses/${id}`, { method: "PUT", body: data }),
  deleteAddress: id => apiRequest(`/api/customer/addresses/${id}`, { method: "DELETE" }),
  orders: () => apiRequest("/api/customer/bookings"),
  order: id => apiRequest(`/api/customer/bookings/${id}`),
  cancelOrder: id => apiRequest(`/api/customer/bookings/${id}/cancel`, { method: "PATCH" }),
  notifications: () => apiRequest("/api/customer/notifications"),
  markNotificationRead: id => apiRequest(`/api/customer/notifications/${id}/read`, { method: "PATCH" }),
  uploadProfileImage: data => apiRequest("/api/customer/profile/image", { method: "PUT", body: data })
};
