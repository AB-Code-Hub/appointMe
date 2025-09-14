import React, { useEffect, useState } from 'react';
import Calendar from '../components/Calendar';
import TimeSlots from '../components/TimeSlots';
import useAppointmentStore from '../store/appointmentStore';
import { format } from 'date-fns';
import BookingModal from '../components/BookingModal';
import { Calendar as CalendarIcon, Clock, AlertCircle, Lock, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';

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
        createAppointment,
        error
    } = useAppointmentStore();

    const { isAuthenticated } = useAuthStore();
    
    const [localError, setLocalError] = useState(null);

    // Fetch initial data when the component mounts
    useEffect(() => {
        const loadData = async () => {
            try {
                setLocalError(null);
                await fetchAvailability();
                await fetchAppointmentsByDate(selectedDate);
            } catch (err) {
                setLocalError('Failed to load availability data. Please try again.');
                console.error('Error loading data:', err);
            }
        };

        loadData();
    }, []);

    // Fetch appointments when selectedDate changes
    useEffect(() => {
        if (selectedDate) {
            const loadAppointments = async () => {
                try {
                    setLocalError(null);
                    await fetchAppointmentsByDate(selectedDate);
                } catch (err) {
                    setLocalError('Failed to load appointments. Please try again.');
                    console.error('Error loading appointments:', err);
                }
            };

            loadAppointments();
        }
    }, [selectedDate]);

    const handleDateSelect = (date) => {
        setSelectedDate(date);
    };

    const handleSlotClick = (timeSlot) => {
        openModal(timeSlot);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Admin Login Link */}
                <div className="flex justify-end mb-6">
                   {
                    isAuthenticated ? (
 <Link 
                        to="/admin" 
                        className="flex items-center px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        <User className="h-4 w-4 mr-2" />
                        Admin Page
                    </Link>
                    ) : (
                         <Link 
                        to="/login" 
                        className="flex items-center px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        <Lock className="h-4 w-4 mr-2" />
                        Admin Login
                    </Link>
                    )
                   }
                </div>

                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Book an Appointment
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Select a date and time that works best for you. We're looking forward to seeing you!
                    </p>
                </div>

                {/* Error Display */}
                {(error || localError) && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-8 flex items-start">
                        <AlertCircle className="text-red-500 mr-3 mt-0.5" size={20} />
                        <div>
                            <p className="text-red-700 font-medium">Something went wrong</p>
                            <p className="text-red-600">{error || localError}</p>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Side: Calendar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-lg p-6 h-full">
                            <div className="flex items-center mb-6">
                                <CalendarIcon className="text-blue-600 mr-2" size={24} />
                                <h2 className="text-xl font-semibold text-gray-800">Select a Date</h2>
                            </div>
                            <Calendar 
                                selectedDate={selectedDate} 
                                setSelectedDate={handleDateSelect} 
                            />
                        </div>
                    </div>

                    {/* Right Side: Time Slots */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl shadow-lg p-6 h-full">
                            <div className="flex items-center mb-6">
                                <Clock className="text-blue-600 mr-2" size={24} />
                                <h2 className="text-xl font-semibold text-gray-800">
                                    Available Time Slots
                                </h2>
                            </div>
                            
                            <div className="mb-4">
                                <p className="text-gray-600">
                                    For: <span className="text-blue-600 font-medium">
                                        {format(selectedDate, 'EEEE, MMMM do, yyyy')}
                                    </span>
                                </p>
                            </div>

                            {isLoading ? (
                                <div className="flex flex-col items-center justify-center py-12">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                                    <p className="text-gray-600">Loading available slots...</p>
                                </div>
                            ) : (
                                <TimeSlots
                                    selectedDate={selectedDate}
                                    availability={availability}
                                    appointments={appointments}
                                    onSlotClick={handleSlotClick}
                                />
                            )}
                        </div>
                    </div>
                </div>

                <BookingModal
                    isOpen={isModalOpen}
                    onClose={closeModal}
                    selectedTimeSlot={selctedTimeSlot}
                    selectedDate={selectedDate}
                    onConfirmBooking={createAppointment}
                />
            </div>
        </div>
    );
};

export default HomePage;