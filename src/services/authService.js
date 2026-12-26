import axios from "axios";
import { API_BASE_URL } from "../config";

const BASE_URL = `${API_BASE_URL}/auth`;

export const registerUser = (user) => {
  return axios.post(`${BASE_URL}/register`, user);
};

export const loginUser = (credentials) => {
  return axios.post(`${BASE_URL}/login`, credentials);
};