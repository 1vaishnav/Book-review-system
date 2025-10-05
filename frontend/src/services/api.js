import axios from "axios";

// Create base axios instance
const api = axios.create({
  baseURL: "http://localhost:4000/api", // backend server
  headers: {
    "Content-Type": "application/json",
  },
});

// Auth API
export const authAPI = {
  login: (data) => api.post("/auth/login", data),
  register: (data) => api.post("/auth/register", data),
  profile: (token) =>
    api.get("/profile", {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

// Books API
export const booksAPI = {
  getAll: () => api.get("/books"),
  getById: (id) => api.get(`/books/${id}`),
  create: (data, token) =>
    api.post("/books", data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  update: (id, data, token) =>
    api.put(`/books/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  delete: (id, token) =>
    api.delete(`/books/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

// Reviews API
export const reviewsAPI = {
  getAll: (bookId) => api.get(`/books/${bookId}/reviews`),
  add: (bookId, data, token) =>
    api.post(`/books/${bookId}/reviews`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};
