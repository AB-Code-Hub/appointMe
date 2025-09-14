import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { format } from 'date-fns';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Loader, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  ArrowLeft,
  AlertTriangle
} from 'lucide-react';

const CancellationPage = () => {
    const { token } = useParams();
    const [status, setStatus] = useState('loading');
    const [appointment, setAppointment] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const verifyToken = async () => {
            try {
                const response = await axiosClient.get(`/appointments/verify/${token}`);
                setAppointment(response.data?.data);
                setStatus('confirm');
            } catch (err) {
                setErrorMessage(err.response?.data?.message || 'Invalid or expired cancellation link.');
                setStatus('error');
            }
        };
        verifyToken();
    }, [token]);

    const handleConfirmCancellation = async () => {
        const promise = axiosClient.delete(`/appointments/cancel/${token}`);
        
        toast.promise(promise, {
            loading: 'Cancelling your appointment...',
            success: (res) => res.data.message,
            error: (err) => err.response?.data?.message || 'Failed to cancel appointment',
        });

        try {
            await promise;
            setStatus('success');
        } catch (err) {
            setErrorMessage(err.response?.data?.message || 'An unexpected error occurred');
            setStatus('error');
        }
    };

    const renderContent = () => {
        switch (status) {
            case 'loading':
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <Loader className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-700 mb-2">Verifying Cancellation Link</h2>
                        <p className="text-gray-500">Please wait while we verify your cancellation request...</p>
                    </motion.div>
                );

            case 'error':
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <div className="bg-red-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <XCircle className="h-8 w-8 text-red-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-red-600 mb-3">Cancellation Failed</h2>
                        <p className="text-gray-700 mb-6">{errorMessage}</p>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-600">
                                If you believe this is an error, please contact our support team.
                            </p>
                        </div>
                    </motion.div>
                );

            case 'success':
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-green-600 mb-3">Appointment Cancelled</h2>
                        <p className="text-gray-700 mb-6">
                            Your appointment has been successfully cancelled. A confirmation email has been sent to you.
                        </p>
                        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                            <p className="text-sm text-green-700">
                                Thank you for notifying us. We hope to serve you better in the future.
                            </p>
                        </div>
                    </motion.div>
                );

            case 'confirm':
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <AlertTriangle className="h-8 w-8 text-yellow-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Confirm Cancellation</h2>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to cancel your appointment?
                        </p>

                        {/* Appointment Details */}
                        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 mb-6">
                            <div className="flex items-center justify-center mb-4">
                                <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                                <span className="text-lg font-semibold text-blue-800">
                                    {format(new Date(appointment.date), 'EEEE, MMMM do, yyyy')}
                                </span>
                            </div>
                            <div className="flex items-center justify-center mb-4">
                                <Clock className="h-5 w-5 text-blue-600 mr-2" />
                                <span className="text-lg font-semibold text-blue-700">
                                    {appointment.timeSlot}
                                </span>
                            </div>
                            <div className="flex items-center justify-center mb-2">
                                <User className="h-4 w-4 text-blue-600 mr-2" />
                                <span className="text-sm text-blue-800">{appointment.clientName}</span>
                            </div>
                            <div className="flex items-center justify-center">
                                <Mail className="h-4 w-4 text-blue-600 mr-2" />
                                <span className="text-sm text-blue-700">{appointment.clientEmail}</span>
                            </div>
                        </div>

                        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 mb-6">
                            <p className="text-sm text-yellow-700">
                                <strong>Note:</strong> Cancellations made less than 24 hours in advance may be subject to our cancellation policy.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleConfirmCancellation}
                                className="w-full px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center"
                            >
                                <XCircle className="h-5 w-5 mr-2" />
                                Yes, Cancel My Appointment
                            </motion.button>
                            <Link
                                to="/"
                                className="inline-block px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
                            >
                                No, Keep My Appointment
                            </Link>
                        </div>
                    </motion.div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                <AnimatePresence mode="wait">
                    {renderContent()}
                </AnimatePresence>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-8 text-center"
                >
                    <Link 
                        to="/" 
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Booking Page
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default CancellationPage;