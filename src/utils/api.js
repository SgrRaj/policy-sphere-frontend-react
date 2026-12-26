import axios from "axios";
import { API_BASE_URL } from "../config";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// ✅ Add Basic Auth header automatically
api.interceptors.request.use((config) => {
  const auth = localStorage.getItem("auth");

  if (auth) {
    config.headers.Authorization = `Basic ${auth}`; // 🔥 IMPORTANT
  }

  return config;
});

export default api;