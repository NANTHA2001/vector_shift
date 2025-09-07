import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});
