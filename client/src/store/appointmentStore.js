import { create } from "zustand";
import axiosClient from "../api/axiosClient";
import { format } from "date-fns";

const useAppointmentStore = create((set, get) => ({
  // STATE
  selectedDate: new Date(),
  availability: [], // Weekly schedule from the backend
  appointments: [], // Booked slots for the selectedDate
  isLoading: false,
  isModalOpen: false,
  selectedTimeSlot: null,

  // ACTIONS
  setSelectedDate: (date) => {
    if (!date) {
      return;
    }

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

    if (!date) {
      return;
    }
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

  openModal: (timeSlot) => set({ isModalOpen: true, selectedTimeSlot: timeSlot }),

  closeModal: () => set({ isModalOpen: false, selectedTimeSlot: null }),

  createAppointment: async (bookingDetails) => {
    const {selectedDate,  selectedTimeSlot } = get();
    try {
      const appointmentData = {

          ...bookingDetails,
          date: format(selectedDate, 'yyyy-MM-dd'),
          timeSlot: selectedTimeSlot,
      };

      await axiosClient.post('/appointments', appointmentData);

      get().closeModal();
       await get().fetchAppointmentsByDate(selectedDate)
       return {success: true}

    } catch (error) {
      console.error("Failed to create appointment :", error.response?.data?.message || error.message);
      return {success:false, message: error.response?.data?.message || "An unexpected error occurred"}
    }
  }

}));

export default useAppointmentStore;
