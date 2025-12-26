import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 5000
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    console.log("Request Sent:", config);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor + Retry Logic
api.interceptors.response.use(
  (response) => {
    console.log("Response Received:", response);
    return response;
  },
  async (error) => {
    const config = error.config;
    if (!config._retry) {
      config._retry = true;
      return api(config); // retry once
    }
    return Promise.reject(error);
  }
);

export default api;