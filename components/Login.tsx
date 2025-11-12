import React, { useState } from 'react';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (email: string, role: UserRole) => void;
}

const SchoolIcon: React.FC = () => (
  <svg className="w-16 h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422A12.083 12.083 0 0121 18.782a12.042 12.042 0 01-9 2.218 12.042 12.042 0 01-9-2.218A12.083 12.083 0 013 10.578L12 14z"></path>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" opacity="0.5"></path>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-6.578l9 5 9-5V21"></path>
  </svg>
);


const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('student@school.edu');
  const [password, setPassword] = useState('password');
  const [role, setRole] = useState<UserRole>(UserRole.Student);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, role);
  };

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    switch(newRole) {
      case UserRole.Admin:
        setEmail('admin@school.edu');
        break;
      case UserRole.Teacher:
        setEmail('teacher@school.edu');
        break;
      case UserRole.Student:
        setEmail('student@school.edu');
        break;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-8">
        <div className="text-center">
            <div className="flex justify-center items-center mb-4">
                <SchoolIcon />
            </div>
          <h2 className="text-3xl font-extrabold text-gray-900">Smart Campus Attendance</h2>
          <p className="mt-2 text-sm text-gray-600">Sign in to your account</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700">I am a</label>
            <select
              id="role"
              name="role"
              value={role}
              onChange={(e) => handleRoleChange(e.target.value as UserRole)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value={UserRole.Student}>Student</option>
              <option value={UserRole.Teacher}>Teacher</option>
              <option value={UserRole.Admin}>Admin</option>
            </select>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              readOnly
              className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-gray-100"
            />
          </div>
          <div>
            <label htmlFor="password-stub" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              id="password-stub"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder='(use any password)'
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
