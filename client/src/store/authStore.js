import { create } from "zustand";
import axiosClient from "../api/axiosClient";

const useAuthStore = create((set) => ({
  isAuthenticated: false,
  user: null,
  isLoading: true,

  login: async (username, password) => {
    const response = await axiosClient.post("/auth/login", {
      username,
      password,
    });

    console.log(response.data.data);
    if (response.data.success) {
      set({
        isAuthenticated: true,
        user: response.data.data, 
        isLoading: false,
      });
    } else {
      set({ isAuthenticated: false, user: null, isLoading: false });
    }
  },

  logout: async () => {
    const res = await axiosClient.post("/auth/logout");
    if (res.data.success) {
      set({ isAuthenticated: false, user: null, isLoading: false });
    } else {
      set({ isAuthenticated: true, user: res.data.data, isLoading: false });
    }
  },

  checkAuth: async () => {
    try {
      const res = await axiosClient.get("/auth/check");
      if (res.data.success) {
        set({ isAuthenticated: true, user: res.data.data, isLoading: false });
      }
    } catch (error) {
      set({ isAuthenticated: false, user: null, isLoading: false });
    }
  },
}));

export default useAuthStore;
