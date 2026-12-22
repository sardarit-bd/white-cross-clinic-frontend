import axios from "axios";
import { getAccessToken, refreshAccessToken } from "@/lib/session";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL + "/api",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// On 401, refresh once and repeat the request
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;
    const url = config?.url || "";
    const isPublicAuth = url.startsWith("/auth/") && url !== "/auth/me";

    if (response?.status !== 401 || !config || config._retried || isPublicAuth) {
      return Promise.reject(error);
    }

    config._retried = true;
    const token = await refreshAccessToken();
    if (!token) return Promise.reject(error);
    return api(config);
  },
);

export default api;