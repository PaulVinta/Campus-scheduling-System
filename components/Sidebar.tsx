import React from 'react';
import { User, UserRole, Page } from '../types';

// Icons
const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const AttendanceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
const QRIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6.586 4.414l-1.414-1.414M6 12H4m14 0h2M12 20v-1m6.414-13.586l-1.414 1.414M5.586 5.586L7 7m11 4a5 5 0 11-10 0 5 5 0 0110 0z" /></svg>;
const ReportsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const ProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const LogoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>;
const SchoolIcon = () => <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422A12.083 12.083 0 0121 18.782a12.042 12.042 0 01-9 2.218 12.042 12.042 0 01-9-2.218A12.083 12.083 0 013 10.578L12 14z"></path><path d="M9 17l3 3 3-3" opacity="0.5"></path></svg>;

interface NavItemProps {
    page: Page;
    label: string;
    icon: React.ReactNode;
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
}

const NavItem: React.FC<NavItemProps> = ({ page, label, icon, currentPage, setCurrentPage }) => {
    const isActive = currentPage === page;
    return (
        <a
            href="#"
            onClick={(e) => { e.preventDefault(); setCurrentPage(page); }}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-700 text-white' : 'text-blue-100 hover:bg-blue-700 hover:text-white'}`}
        >
            {icon}
            <span className="font-medium">{label}</span>
        </a>
    );
};


interface SidebarProps {
  user: User;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, currentPage, setCurrentPage, onLogout }) => {
    const navItems = [
        { page: Page.Dashboard, label: 'Dashboard', icon: <DashboardIcon />, roles: [UserRole.Admin, UserRole.Teacher, UserRole.Student] },
        { page: Page.Attendance, label: 'Attendance', icon: <AttendanceIcon />, roles: [UserRole.Admin, UserRole.Teacher] },
        { page: Page.QRScanner, label: 'QR Scan', icon: <QRIcon />, roles: [UserRole.Admin, UserRole.Teacher] },
        { page: Page.Reports, label: 'Reports', icon: <ReportsIcon />, roles: [UserRole.Admin, UserRole.Teacher] },
        { page: Page.Profile, label: 'Profile', icon: <ProfileIcon />, roles: [UserRole.Admin, UserRole.Teacher, UserRole.Student] },
    ];
    
  return (
    <div className="hidden md:flex flex-col w-64 bg-blue-800 text-white">
      <div className="flex items-center justify-center h-20 border-b border-blue-700">
        <div className="flex items-center space-x-3">
          <SchoolIcon />
          <h1 className="text-xl font-bold">SmartCampus</h1>
        </div>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.filter(item => item.roles.includes(user.role)).map(item => (
            <NavItem key={item.page} {...item} currentPage={currentPage} setCurrentPage={setCurrentPage} />
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-blue-700">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); onLogout(); }}
          className="flex items-center space-x-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-700 hover:text-white transition-colors"
        >
          <LogoutIcon />
          <span className="font-medium">Logout</span>
        </a>
      </div>
    </div>
  );
};

export default Sidebar;
