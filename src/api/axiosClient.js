import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5000/api", // đổi sang URL server của bạn
  headers: {
    "Content-Type": "application/json",
  },
});

// interceptor request (gắn token nếu có)
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // nếu bạn có login
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// interceptor response
axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error(error);
    return Promise.reject(error);
  }
);

export default axiosClient;
