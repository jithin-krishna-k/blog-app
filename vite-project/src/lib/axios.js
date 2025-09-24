import axios from "axios";

// Base URL from .env
const BASE_URL = import.meta.env.VITE_BASE_URL;

// 👉 1. API instance WITH token
const APIToken = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add Authorization token dynamically via interceptor
APIToken.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});


// 👉 2. APIToken instance WITHOUT token (e.g. login/register)
const API = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export { API, APIToken };
