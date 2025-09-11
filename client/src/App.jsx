import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import useAuthStore from './store/authStore';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';



function App() {

  const {checkAuth, isLoading} = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])


   if (isLoading) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

  return (
    <div className="min-h-screen bg-gray-50">
       <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#4ade80',
              secondary: '#fff',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <Routes>
        {/* Public Routes */}
        
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        
        {/* Protected Admin Routes */}

        <Route path='/admin' element={<AdminDashboard />} />
      </Routes>
    </div>
  );
}

export default App;