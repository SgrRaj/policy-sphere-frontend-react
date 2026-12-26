// API base URL is configurable at build/deploy time via REACT_APP_API_URL.
export const API_BASE_URL =
  (process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.replace(/\/$/, "")) ||
  "http://localhost:8183";
