import React, { useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Save, 
  Clock, 
  Plus, 
  X, 
  ArrowLeft, 
  Loader,
  CheckCircle,
  AlertCircle,
  Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminAvailabilityPage = () => {
    const [availability, setAvailability] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCurrentAvailability = async () => {
            try {
                setIsLoading(true);
                const response = await axiosClient.get('/availability');
                setAvailability(response.data?.data || []);
            } catch (err) {
                setError('Failed to load availability data. Please try again.');
                console.error('Error loading availability:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCurrentAvailability();
    }, []);

    const handleDayToggle = (dayOfWeek) => {
        setAvailability(prev =>
            prev.map(day =>
                day.dayOfWeek === dayOfWeek 
                    ? { ...day, isAvailable: !day.isAvailable } 
                    : day
            )
        );
    };

    const handleTimeChange = (dayOfWeek, field, value) => {
        setAvailability(prev =>
            prev.map(day =>
                day.dayOfWeek === dayOfWeek ? { ...day, [field]: value } : day
            )
        );
    };

    const handleBreakChange = (dayOfWeek, breakIndex, field, value) => {
        setAvailability(prev =>
            prev.map(day =>
                day.dayOfWeek === dayOfWeek
                    ? {
                          ...day,
                          breakTimes: day.breakTimes.map((br, index) =>
                              index === breakIndex ? { ...br, [field]: value } : br
                          ),
                      }
                    : day
            )
        );
    };
    
    const addBreak = (dayOfWeek) => {
        setAvailability(prev =>
            prev.map(day =>
                day.dayOfWeek === dayOfWeek
                    ? { 
                        ...day, 
                        breakTimes: [...(day.breakTimes || []), { start: '12:00', end: '13:00' }] 
                      }
                    : day
            )
        );
    };

    const removeBreak = (dayOfWeek, breakIndex) => {
        setAvailability(prev =>
            prev.map(day =>
                day.dayOfWeek === dayOfWeek
                    ? { 
                        ...day, 
                        breakTimes: day.breakTimes.filter((_, index) => index !== breakIndex) 
                      }
                    : day
            )
        );
    };

    const handleSave = async () => {
        setIsSaving(true);
        setError('');
        setSuccess('');
        
        try {
            await axiosClient.put('/availability', availability);
            setSuccess('Availability schedule saved successfully!');
            toast.success('Availability schedule saved successfully!');
            setTimeout(() => navigate('/admin'), 3000);
            
        } catch (err) {
            toast.error('Failed to save schedule. Please try again.');
            setError('Failed to save schedule. Please try again.');
            console.error('Error saving availability:', err);
        } finally {
            setIsSaving(false);
            setTimeout(() => setSuccess(''), 5000);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader className="animate-spin h-8 w-8 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading availability schedule...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.header 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-6 border-b border-gray-200"
                >
                    <div className="mb-4 sm:mb-0">
                        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                            <Calendar className="h-8 w-8 text-blue-600 mr-3" />
                            Manage Availability
                        </h1>
                        <p className="text-gray-600 mt-2">Set your working hours and breaks for each day</p>
                    </div>
                    <Link 
                        to="/admin" 
                        className="flex items-center px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Dashboard
                    </Link>
                </motion.header>

                {/* Messages */}
                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start"
                        >
                            <AlertCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                            <p className="text-red-700">{error}</p>
                        </motion.div>
                    )}
                    {success && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start"
                        >
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                            <p className="text-green-700">{success}</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Availability Settings */}
                <div className="space-y-6">
                    {availability.map((day) => (
                        <motion.div 
                            key={day.dayOfWeek}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2 sm:mb-0">
                                    {day.dayOfWeek}
                                </h3>
                                <label className="flex items-center cursor-pointer">
                                    <div className="relative">
                                        <input 
                                            type="checkbox" 
                                            checked={day.isAvailable} 
                                            onChange={() => handleDayToggle(day.dayOfWeek)} 
                                            className="sr-only" 
                                        />
                                        <div className={`w-14 h-7 rounded-full transition-colors ${day.isAvailable ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                                        <div className={`absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform ${day.isAvailable ? 'transform translate-x-7' : ''}`}></div>
                                    </div>
                                    <span className="ml-3 text-sm font-medium text-gray-900">
                                        {day.isAvailable ? 'Available' : 'Unavailable'}
                                    </span>
                                </label>
                            </div>

                            {day.isAvailable && (
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {/* Working Hours */}
                                    <div className="space-y-3">
                                        <label className="block text-sm font-medium text-gray-700 flex items-center">
                                            <Clock className="h-4 w-4 mr-2 text-blue-600" />
                                            Working Hours
                                        </label>
                                        <div className="flex items-center space-x-3">
                                            <input 
                                                type="time" 
                                                value={day.startTime || ''} 
                                                onChange={(e) => handleTimeChange(day.dayOfWeek, 'startTime', e.target.value)} 
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" 
                                            />
                                            <span className="text-gray-500">to</span>
                                            <input 
                                                type="time" 
                                                value={day.endTime || ''} 
                                                onChange={(e) => handleTimeChange(day.dayOfWeek, 'endTime', e.target.value)} 
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" 
                                            />
                                        </div>
                                    </div>
                                    
                                    {/* Breaks */}
                                    <div className="space-y-3">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Break Times
                                        </label>
                                        <div className="space-y-3">
                                            {(day.breakTimes || []).map((br, index) => (
                                                <div key={index} className="flex items-center space-x-3">
                                                    <input 
                                                        type="time" 
                                                        value={br.start} 
                                                        onChange={(e) => handleBreakChange(day.dayOfWeek, index, 'start', e.target.value)} 
                                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" 
                                                    />
                                                    <span className="text-gray-500">to</span>
                                                    <input 
                                                        type="time" 
                                                        value={br.end} 
                                                        onChange={(e) => handleBreakChange(day.dayOfWeek, index, 'end', e.target.value)} 
                                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" 
                                                    />
                                                    <button 
                                                        onClick={() => removeBreak(day.dayOfWeek, index)} 
                                                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        <X className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            ))}
                                            <button 
                                                onClick={() => addBreak(day.dayOfWeek)} 
                                                className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                                            >
                                                <Plus className="h-4 w-4 mr-1" />
                                                Add Break
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Save Button */}
                <motion.footer 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-8 text-center"
                >
                    <button 
                        onClick={handleSave} 
                        disabled={isSaving}
                        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
                    >
                        {isSaving ? (
                            <>
                                <Loader className="animate-spin h-5 w-5 mr-2" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="h-5 w-5 mr-2" />
                                Save Schedule
                            </>
                        )}
                    </button>
                </motion.footer>
            </div>
        </div>
    );
};

export default AdminAvailabilityPage;