import axios from "axios";

// Create a pre-configured instance of axios
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true, // Crucial for sending HTTP-only cookies
});

// Log the base URL to verify it's working

// You can add interceptors here later if needed
// For example, for handling global errors:
/*
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle global errors (e.g., show a toast notification)
    console.error("API Error:", error.response?.data?.message || error.message);
    return Promise.reject(error);
  }
);
*/

export default axiosClient;
