import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import AdminDashboard from './views/AdminDashboard';
import CitizenDashboard from './views/CitizenDashboard';
import NgoDashboard from './views/NgoDashboard';
import VolunteerDashboard from './views/VolunteerDashboard';

function DashboardRouter() {
  const { userRole } = useApp();

  switch (userRole) {
    case 'admin':
      return <AdminDashboard />;
    case 'citizen':
      return <CitizenDashboard />;
    case 'ngo':
      return <NgoDashboard />;
    case 'volunteer':
      return <VolunteerDashboard />;
    default:
      return <CitizenDashboard />;
  }
}

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
      {/* Header Branding Navbar */}
      <Navbar />
      
      {/* Main app panel */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        {/* Dashboard view based on active role */}
        <DashboardRouter />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
