import axios from "axios";
 
// Base URL
axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";
 
// Common Headers
axios.defaults.headers.common["Content-Type"] = "application/json";
axios.defaults.headers.common["Authorization"] = "Bearer token123";
 
// Request Interceptor
axios.interceptors.request.use(
  (config) => {
    console.log(" Request Sent:", config.url);
    return config;
  },
  (error) => Promise.reject(error)
);
 
// Response Interceptor
axios.interceptors.response.use(
  (response) => {
    console.log(" Response Received:", response.status);
    return response;
  },
  (error) => {
    console.error(" Response Error:", error);
    return Promise.reject(error);
  }
);
 
export default axios;