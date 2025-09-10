import React, { useEffect } from 'react';
import Calendar from '../components/Calendar';
import TimeSlots from '../components/TimeSlots';
import useAppointmentStore from '../store/appointmentStore';
import { format } from 'date-fns';
import BookingModal from '../components/BookingModal';

const HomePage = () => {
    // Get state and actions from the Zustand store
    const {
        selectedDate,
        setSelectedDate,
        availability,
        appointments,
        fetchAvailability,
        fetchAppointmentsByDate,
        isLoading,
        isModalOpen,
        selctedTimeSlot,
        openModal,
        closeModal,
        createAppointment
    } = useAppointmentStore();

    
    

    // Fetch initial data when the component mounts
    useEffect(() => {
        fetchAvailability();
        fetchAppointmentsByDate(selectedDate);
    }, []); // Empty dependency array means this runs only once on mount

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-8">
                Book an Appointment
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Side: Calendar */}
                <div className="md:col-span-1 flex justify-center">
                    <Calendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
                </div>

                {/* Right Side: Time Slots */}
                <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">
                        Available Slots for: <span className="text-blue-600">{format(selectedDate, 'EEEE, MMMM do')}</span>
                    </h2>
                    
                      {isLoading && !isModalOpen ? ( // Don't show loader when modal is open
                        <div className="text-center py-10">Loading...</div>
                    ) : (
                        <TimeSlots
                            selectedDate={selectedDate}
                            availability={availability}
                            appointments={appointments}
                            onSlotClick={openModal} // <-- Pass the action to TimeSlots
                        />
                    )}
                </div>
            </div>

                    <BookingModal
                    isOpen={isModalOpen}
                    onClose={closeModal}
                    selectedTimeSlot={selctedTimeSlot}
                    onConfirmBooking={createAppointment}
                    />

        </div>
    );
};

export default HomePage;