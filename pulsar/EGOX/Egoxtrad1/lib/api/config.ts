import Axios from "axios";
import Cookies from "js-cookie";

const api = Axios.create({
  baseURL: "http://57.128.65.81:8080/api",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "Cache-Control": "no-cache",
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = Cookies.get("id_token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
