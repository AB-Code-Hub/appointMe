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
   try {
     const res = await axiosClient.post("/auth/logout");
     console.log(res.data);
     if (res.data.success) {
       set({ isAuthenticated: false, user: null, isLoading: false });
     } 
     
   } catch (error) {
    console.error(error)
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
