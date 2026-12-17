import axios from "axios";
import { clearSession, getSession, saveSession } from "./session";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASEURL, //"http://localhost:3000/api"
});

// 
api.interceptors.request.use((config) => {
  const session = getSession();
  if (session) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }
  return config;
});

const refreshAccessToken = async () => {
  const session = getSession();
  const response = await axios.post(`${import.meta.env.VITE_BASEURL}/refresh`, {
    refreshToken: session.refreshToken,
  });
  saveSession({ ...session, accessToken: response.data.accessToken });
};

let refreshPromise = null;

//reewfr4sj token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config;
    const shouldRefresh = error.response?.status === 401 &&  request.url !== "/login" && !request.retried;

    if (!shouldRefresh) throw error;
    request.retried = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }
      await refreshPromise;
    } catch {
      clearSession();
      window.location.href = "/login";
      throw error;
    }

    return api(request);
  },
);

export default api;
