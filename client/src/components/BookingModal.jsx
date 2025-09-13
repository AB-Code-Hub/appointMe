import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Calendar, User, Mail, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

// Define validation schema with Zod
const bookingSchema = z.object({
    clientName: z.string()
        .min(2, { message: 'Name must be at least 2 characters long' })
        .max(50, { message: 'Name must be less than 50 characters' })
        .regex(/^[a-zA-Z\s]+$/, { message: 'Name can only contain letters and spaces' }),
    clientEmail: z.string()
        .email({ message: 'Please enter a valid email address' })
        .max(100, { message: 'Email must be less than 100 characters' }),
});

const BookingModal = ({ isOpen, onClose, selectedTimeSlot, selectedDate, onConfirmBooking }) => {
    const {
        register,
        handleSubmit,
        reset,
        setError,
        clearErrors,
        formState: { errors, isSubmitting, isDirty, isValid }
    } = useForm({
        resolver: zodResolver(bookingSchema),
        mode: 'onChange',
        defaultValues: {
            clientName: '',
            clientEmail: ''
        }
    });

    const onSubmit = async (data) => {
        clearErrors('server');
        
        // Show loading toast
        const toastId = toast.loading('Processing your booking...');
        
        try {
            const result = await onConfirmBooking(data);
            
            if (result.success) {
                // Success toast
                toast.success('Appointment booked successfully!', { 
                    id: toastId,
                    duration: 4000,
                    icon: '✅'
                });
                onClose();
            } else {
                // Error toast for specific booking failure
                toast.error(result.message || 'Booking failed. Please try again.', { 
                    id: toastId,
                    duration: 5000
                });
                setError('server', {
                    type: 'manual',
                    message: result.message || 'Booking failed. Please try again.'
                });
            }
        } catch (error) {
            // Unexpected error toast
            toast.error('An unexpected error occurred. Please try again.', { 
                id: toastId,
                duration: 5000
            });
            setError('server', {
                type: 'manual',
                message: 'An unexpected error occurred. Please try again.'
            });
        }
    };

    useEffect(() => {
        if (isOpen) {
            reset();
            clearErrors();
        }
    }, [isOpen, reset, clearErrors]);

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
                    onClick={handleOverlayClick}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3, type: "spring", damping: 25 }}
                        className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-800">Confirm Your Appointment</h2>
                            <button
                                onClick={onClose}
                                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
                                aria-label="Close"
                                disabled={isSubmitting}
                            >
                                <X size={24} />
                            </button>
                        </div>
                        
                        <div className="p-6">
                            <div className="flex items-center bg-blue-50 rounded-lg p-4 mb-6">
                                <Calendar className="text-blue-600 mr-3" size={20} />
                                <div>
                                    <p className="font-medium text-gray-700">
                                        {selectedDate && new Date(selectedDate).toLocaleDateString('en-US', { 
                                            weekday: 'long', 
                                            month: 'long', 
                                            day: 'numeric' 
                                        })}
                                    </p>
                                    <p className="text-blue-600 font-semibold">
                                        {selectedTimeSlot}
                                    </p>
                                </div>
                            </div>
                            
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="clientName" className="block text-sm font-medium text-gray-700 mb-1">
                                            Full Name
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <User size={18} className="text-gray-400" />
                                            </div>
                                            <input 
                                                type="text" 
                                                id="clientName" 
                                                {...register('clientName')}
                                                className={`pl-10 w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition
                                                    ${errors.clientName ? 'border-red-500' : 'border-gray-300'}`}
                                                placeholder="Enter your full name"
                                                disabled={isSubmitting}
                                            />
                                        </div>
                                        {errors.clientName && (
                                            <p className="text-red-500 text-sm mt-1 flex items-center">
                                                <span className="mr-1">•</span>
                                                {errors.clientName.message}
                                            </p>
                                        )}
                                    </div>
                                    
                                    <div>
                                        <label htmlFor="clientEmail" className="block text-sm font-medium text-gray-700 mb-1">
                                            Email Address
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Mail size={18} className="text-gray-400" />
                                            </div>
                                            <input 
                                                type="email" 
                                                id="clientEmail" 
                                                {...register('clientEmail')}
                                                className={`pl-10 w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition
                                                    ${errors.clientEmail ? 'border-red-500' : 'border-gray-300'}`}
                                                placeholder="Enter your email"
                                                disabled={isSubmitting}
                                            />
                                        </div>
                                        {errors.clientEmail && (
                                            <p className="text-red-500 text-sm mt-1 flex items-center">
                                                <span className="mr-1">•</span>
                                                {errors.clientEmail.message}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                
                                {errors.server && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
                                    >
                                        {errors.server.message}
                                    </motion.div>
                                )}
                                
                                <div className="mt-8 flex flex-col sm:flex-row sm:justify-end space-y-3 sm:space-y-0 sm:space-x-3">
                                    <button 
                                        type="button" 
                                        onClick={onClose} 
                                        className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition disabled:opacity-50"
                                        disabled={isSubmitting}
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit" 
                                        disabled={isSubmitting || !isDirty || !isValid}
                                        className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center disabled:bg-blue-300 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader size={18} className="animate-spin mr-2" />
                                                Booking...
                                            </>
                                        ) : 'Confirm Booking'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default BookingModal;