import { create } from "zustand";
import axiosClient from "../api/axiosClient";
import { format } from "date-fns";

const useAppointmentStore = create((set, get) => ({
  // STATE
  selectedDate: new Date(),
  availability: [], // Weekly schedule from the backend
  appointments: [], // Booked slots for the selectedDate
  isLoading: false,

  // ACTIONS
  setSelectedDate: (date) => {
    set({ selectedDate: date });
    // When the date changes, automatically fetch appointments for the new date
    get().fetchAppointmentsByDate(date);
  },

  fetchAvailability: async () => {
    set({ isLoading: true });
    try {
      const response = await axiosClient.get("/availability");
      set({ availability: response.data?.data }); // Access the data property of ApiResponse
    } catch (error) {
      console.error("Failed to fetch availability:", error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchAppointmentsByDate: async (date) => {
    set({ isLoading: true });
    const formattedDate = format(date, "yyyy-MM-dd");
    try {
      const response = await axiosClient.get(
        `/appointments?date=${formattedDate}`
      );
      set({ appointments: response.data?.data });
    } catch (error) {
      console.error(
        `Failed to fetch appointments for ${formattedDate}:`,
        error
      );
      set({ appointments: [] }); // Clear appointments on error
    } finally {
      set({ isLoading: false });
    }
  },
}));

export default useAppointmentStore;
