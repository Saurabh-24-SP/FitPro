import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { useAuth } from '@/contexts/AuthContext';

const MainLayout: React.FC = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Sidebar />
      <main className="lg:ml-64 flex-1 p-6 lg:p-8 transition-all duration-300">
        <div className="max-w-7xl mx-auto pt-16 lg:pt-0">
          <Outlet />
        </div>
      </main>
      <div className="lg:ml-64 transition-all duration-300">
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
