import React, { useState, useCallback, useMemo } from 'react';
import { User, UserRole, Page } from './types';
import { MOCK_USERS, MOCK_STUDENTS, MOCK_ATTENDANCE } from './constants';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Attendance from './components/Attendance';
import QRScanner from './components/QRScanner';
import Reports from './components/Reports';
import Profile from './components/Profile';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>(Page.Dashboard);

  const handleLogin = useCallback((email: string, role: UserRole) => {
    const user = MOCK_USERS.find(u => u.email === email && u.role === role);
    if (user) {
      setCurrentUser(user);
      setCurrentPage(Page.Dashboard);
    } else {
      // In a real app, you'd show an error message
      alert('Invalid credentials');
    }
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setCurrentPage(Page.Dashboard);
  }, []);

  const pageTitle = useMemo(() => {
    return Object.keys(Page).find(key => Page[key as keyof typeof Page] === currentPage) || 'Dashboard';
  }, [currentPage]);
  
  const renderPage = () => {
    if (!currentUser) return null;
    switch (currentPage) {
      case Page.Dashboard:
        return <Dashboard user={currentUser} students={MOCK_STUDENTS} attendance={MOCK_ATTENDANCE} />;
      case Page.Attendance:
        return <Attendance students={MOCK_STUDENTS} attendance={MOCK_ATTENDANCE} />;
      case Page.QRScanner:
        return <QRScanner />;
      case Page.Reports:
        return <Reports attendance={MOCK_ATTENDANCE} students={MOCK_STUDENTS} />;
      case Page.Profile:
        return <Profile user={currentUser} attendance={MOCK_ATTENDANCE} />;
      default:
        return <Dashboard user={currentUser} students={MOCK_STUDENTS} attendance={MOCK_ATTENDANCE} />;
    }
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar user={currentUser} currentPage={currentPage} setCurrentPage={setCurrentPage} onLogout={handleLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={pageTitle} user={currentUser} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 sm:p-6 md:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
