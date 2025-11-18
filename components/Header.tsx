import React from 'react';
import LogoIcon from './icons/LogoIcon';

interface HeaderProps {
  onLogout: () => void;
  onBackToLanding: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout, onBackToLanding }) => {
  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center z-10">
      <button onClick={onBackToLanding} className="flex items-center space-x-3 group">
        <LogoIcon className="h-8 w-8 text-primary group-hover:text-primary-dark transition-colors" />
        <span className="text-xl font-bold text-gray-800 group-hover:text-primary-dark transition-colors">
          CareVision
        </span>
      </button>
      <button
        onClick={onLogout}
        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors duration-200"
      >
        Logout
      </button>
    </header>
  );
};

export default Header;
