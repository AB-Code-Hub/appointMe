import { create } from "zustand";
import axiosClient from "../api/axiosClient";
import { format } from "date-fns";
import toast from "react-hot-toast";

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
      toast.success("Availability loaded successfully!", { id: 1});
    } catch (error) {
      console.error("Failed to fetch availability:", error);
      toast.error("Failed to load availability. Please try again.", {id: 1});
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
      toast.error("Failed to load appointments. Please try again.", {id: 1});
    } finally {
      set({ isLoading: false });
    }
  },

  openModal: (timeSlot) => set({ isModalOpen: true, selectedTimeSlot: timeSlot }),

  closeModal: () => set({ isModalOpen: false, selectedTimeSlot: null }),

  createAppointment: async (bookingDetails) => {
    const { selectedDate, selectedTimeSlot } = get();
    // --- Use toast.promise for clean loading/success/error states ---
    const promise = axiosClient.post('/appointments', {
        ...bookingDetails,
        date: format(selectedDate, 'yyyy-MM-dd'),
        timeSlot: selectedTimeSlot,
    });

    toast.promise(promise, {
        loading: 'Booking your appointment...',
        success: 'Appointment booked successfully!',
        error: (err) => err.response?.data?.message || 'Booking failed. Please try again.',
    });

    try {
        await promise;
        get().closeModal();
        await get().fetchAppointmentsByDate(selectedDate);
        return { success: true };
    } catch (error) {
        // The toast will handle displaying the error.
        return { success: false, message: error.response?.data?.message };
    }
},

}));

export default useAppointmentStore;