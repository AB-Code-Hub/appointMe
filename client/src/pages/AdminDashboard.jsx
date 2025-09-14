import React, { useEffect, useState } from 'react';
import useAuthStore from '../store/authStore';
import useAppointmentStore from '../store/appointmentStore';
import { Link, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import Calendar from '../components/Calendar';
import axiosClient from '../api/axiosClient';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogOut, 
  Calendar as CalendarIcon, 
  User, 
  Mail, 
  Clock, 
  X, 
  Loader,
  AlertCircle,
  CheckCircle,
  Home,
  Settings
} from 'lucide-react';

// Confirmation Modal Component for Cancellation
const CancelConfirmationModal = ({ isOpen, onClose, onConfirm, appointment }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Cancel Appointment</h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <p className="text-gray-600 mb-4">
              Are you sure you want to cancel the appointment for <strong>{appointment?.clientName}</strong> at <strong>{appointment?.timeSlot}</strong>?
            </p>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
              <p className="text-yellow-700 text-sm">
                This action cannot be undone. The client will be notified of the cancellation.
              </p>
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition"
              >
                Keep Appointment
              </button>
              <button
                onClick={onConfirm}
                className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition"
              >
                Confirm Cancellation
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// A new sub-component for the list
const AppointmentList = ({ appointments, onCancelClick, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader className="animate-spin h-8 w-8 text-blue-600" />
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="text-center py-12">
        <CalendarIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <p className="text-gray-500 text-lg">No appointments for this day.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {appointments
          .sort((a, b) => a.timeSlot.localeCompare(b.timeSlot))
          .map((app) => (
            <motion.div
              key={app._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <Clock className="h-4 w-4 text-blue-600 mr-2" />
                    <span className="font-bold text-lg text-blue-700">{app.timeSlot}</span>
                    {app.status === 'cancelled' && (
                      <span className="ml-2 px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                        Cancelled
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center mb-1">
                    <User className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-gray-800">{app.clientName}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">{app.clientEmail}</span>
                  </div>
                  
                  {app.notes && (
                    <div className="mt-2 p-2 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">{app.notes}</p>
                    </div>
                  )}
                </div>
                
                {app.status !== 'cancelled' && app.status !== 'blocked' && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onCancelClick(app)}
                    className="ml-4 px-3 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors flex items-center"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
};

const AdminDashboard = () => {
  const { user, logout } = useAuthStore();
  const {
    selectedDate,
    setSelectedDate,
    appointments,
    fetchAppointmentsByDate,
    isLoading
  } = useAppointmentStore();
  const navigate = useNavigate();
  const [cancelLoading, setCancelLoading] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState(null);

  // Fetch appointments when the component mounts or date changes
  useEffect(() => {
    const loadAppointments = async () => {
      try {
        await fetchAppointmentsByDate(selectedDate);
      } catch (error) {
        setMessage({ type: 'error', text: 'Failed to load appointments' });
      }
    };

    loadAppointments();
  }, [selectedDate, fetchAppointmentsByDate]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      setMessage({ type: 'error', text: 'Logout failed' });
    }
  };

  const handleCancelClick = (appointment) => {
    setAppointmentToCancel(appointment);
    setShowCancelModal(true);
  };

  const handleConfirmCancel = async () => {
    if (!appointmentToCancel) return;
    
    setCancelLoading(appointmentToCancel._id);
    try {
      await axiosClient.delete(`/appointments/${appointmentToCancel._id}`);
      setMessage({ type: 'success', text: 'Appointment cancelled successfully' });
      await fetchAppointmentsByDate(selectedDate);
    } catch (error) {
      console.error('Failed to cancel appointment:', error);
      setMessage({ type: 'error', text: 'Could not cancel the appointment' });
    } finally {
      setCancelLoading(null);
      setShowCancelModal(false);
      setAppointmentToCancel(null);
    }
  };

  const handleCloseCancelModal = () => {
    setShowCancelModal(false);
    setAppointmentToCancel(null);
  };

  // Clear message after 3 seconds
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row justify-between items-center mb-8 pb-6 border-b border-gray-200"
        >
          <div className="text-center lg:text-left mb-4 lg:mb-0">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage appointments and availability</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3">
            <Link 
              to="/" 
              className="flex items-center px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Home className="h-4 w-4 mr-2" />
              Home
            </Link>
            <Link 
              to="/admin/availability" 
              className="flex items-center px-4 py-2 text-blue-700 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
            >
              <Settings className="h-4 w-4 mr-2" />
              Availability
            </Link>
            <div className="flex items-center bg-blue-100 px-4 py-2 rounded-full">
              <User className="h-5 w-5 text-blue-600 mr-2" />
              <span className="text-blue-700 font-medium">{user?.username}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </motion.header>

        {/* Message Alert */}
        <AnimatePresence>
          {message.text && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mb-6 p-4 rounded-lg border ${
                message.type === 'error' 
                  ? 'bg-red-50 border-red-200 text-red-700' 
                  : 'bg-green-50 border-green-200 text-green-700'
              }`}
            >
              <div className="flex items-center">
                {message.type === 'error' ? (
                  <AlertCircle className="h-5 w-5 mr-2" />
                ) : (
                  <CheckCircle className="h-5 w-5 mr-2" />
                )}
                {message.text}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Side: Calendar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center mb-6">
                <CalendarIcon className="h-6 w-6 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold text-gray-800">Select Date</h2>
              </div>
              <Calendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
            </div>
          </div>

          {/* Right Side: Appointment List */}
          <div className="lg:col-span-3">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center mb-6">
                <Clock className="h-6 w-6 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold text-gray-800">
                  Appointments for {format(selectedDate, 'EEEE, MMMM do')}
                </h2>
              </div>
              
              <AppointmentList 
                appointments={appointments} 
                onCancelClick={handleCancelClick}
                isLoading={isLoading}
              />
            </div>
          </div>
        </div>

        {/* Cancel Confirmation Modal */}
        <CancelConfirmationModal
          isOpen={showCancelModal}
          onClose={handleCloseCancelModal}
          onConfirm={handleConfirmCancel}
          appointment={appointmentToCancel}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;