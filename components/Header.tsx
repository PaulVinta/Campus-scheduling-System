import React from 'react';
import { User } from '../types';

interface HeaderProps {
  title: string;
  user: User;
}

const Header: React.FC<HeaderProps> = ({ title, user }) => {
  return (
    <header className="flex items-center justify-between h-20 px-6 bg-white border-b border-gray-200">
      <h1 className="text-2xl font-semibold text-gray-800 capitalize">{title.replace('-', ' ')}</h1>
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="font-semibold text-gray-800">{user.name}</p>
          <p className="text-sm text-gray-500">{user.role}</p>
        </div>
        <img src={user.avatar} alt="User Avatar" className="w-12 h-12 rounded-full object-cover" />
      </div>
    </header>
  );
};

export default Header;
