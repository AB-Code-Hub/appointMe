import React from 'react';
import useAuthStore from '../store/authStore';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <div className="flex items-center space-x-4">
                    <p>Welcome, <span className="font-semibold">{user?.username}</span></p>
                    <button onClick={handleLogout} className="px-4 py-2 font-semibold text-white bg-red-600 rounded-md hover:bg-red-700">
                        Logout
                    </button>
                </div>
            </div>
            <p>Admin content will go here...</p>
        </div>
    );
};

export default AdminDashboard;