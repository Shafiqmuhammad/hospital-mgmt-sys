import React, { useState } from 'react';
import { UserRole } from '../types';
import LogoIcon from '../components/icons/LogoIcon';

interface LoginPageProps {
  onLogin: (role: UserRole, username: string) => void;
  onBackToLanding: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBackToLanding }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const lowerCaseUsername = username.toLowerCase();
    
    // Dummy authentication logic based on username
    if (lowerCaseUsername.includes('admin')) {
      onLogin(UserRole.Admin, lowerCaseUsername);
    } else if (lowerCaseUsername.includes('manager')) {
      onLogin(UserRole.Management, lowerCaseUsername);
    } else if (lowerCaseUsername.includes('doctor')) {
      onLogin(UserRole.Doctor, lowerCaseUsername);
    } else if (lowerCaseUsername.includes('receptionist')) {
      onLogin(UserRole.Receptionist, lowerCaseUsername);
    } else if (lowerCaseUsername.includes('pharmacist')) {
      onLogin(UserRole.Pharmacist, lowerCaseUsername);
    } else if (lowerCaseUsername.includes('patient')) {
      onLogin(UserRole.Patient, lowerCaseUsername);
    } else {
      alert('Invalid credentials. Please use one of the quick login options below.');
    }
  };
  
  const quickLoginAccounts = [
      { name: 'Admin', user: 'admin', password: 'password123' },
      { name: 'Manager (HR/Payroll)', user: 'manager', password: 'password123' },
      { name: 'Doctor', user: 'doctor', password: 'password123' },
      { name: 'Receptionist', user: 'receptionist', password: 'password123' },
      { name: 'Pharmacist', user: 'pharmacist', password: 'password123' },
      { name: 'Patient', user: 'patient', password: 'password123' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 font-sans">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
                <LogoIcon className="h-12 w-12 text-primary" />
                <span className="text-4xl font-bold text-gray-800">Care Vision</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-700">Welcome back</h2>
            <p className="text-gray-500">Please sign in to your account</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700" htmlFor="username">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="your.username"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                required
              />
            </div>
            <div className="text-right">
                <a href="#" className="text-sm text-primary hover:underline">Forgot your password?</a>
            </div>
            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark"
              >
                Login
              </button>
            </div>
          </form>
        </div>

        <div className="text-center mt-8 bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-md font-semibold text-gray-600 mb-4">Quick Login Credentials</h3>
            <div className="space-y-3">
                {quickLoginAccounts.map(account => (
                    <div key={account.user} className="flex items-center justify-between p-2 bg-gray-50 rounded-md text-sm">
                        <div>
                            <span className="font-semibold text-gray-800">{account.name}</span>
                            <div className="text-xs text-gray-500 mt-0.5">
                                User: <code className="font-mono bg-gray-200 px-1 rounded">{account.user}</code>, 
                                Pass: <code className="font-mono bg-gray-200 px-1 rounded">{account.password}</code>
                            </div>
                        </div>
                        <button
                            onClick={() => {
                                setUsername(account.user);
                                setPassword(account.password);
                            }}
                            className="px-3 py-1 text-xs font-medium bg-gray-200 text-gray-700 rounded-md hover:bg-primary hover:text-white transition-colors duration-200"
                        >
                            Use
                        </button>
                    </div>
                ))}
            </div>
        </div>

        <div className="text-center mt-6">
          <button
            onClick={onBackToLanding}
            className="text-sm text-gray-500 hover:text-primary hover:underline transition-colors duration-200"
            aria-label="Back to Home"
          >
            &larr; Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;