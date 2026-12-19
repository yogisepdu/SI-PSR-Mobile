import axios from "axios";

// Android Emulator:
// export const API_BASE_URL = "http://10.0.2.2:8000/api";

// HP fisik:
export const API_BASE_URL = "http://10.155.65.114:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export default api;
