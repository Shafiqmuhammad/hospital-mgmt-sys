
import React from 'react';

interface LogoIconProps {
    className?: string;
}

const LogoIcon: React.FC<LogoIconProps> = ({ className = "h-8 w-8" }) => (
  <svg
    className={className}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16 12C16 10.3431 17.3431 9 19 9H29C30.6569 9 32 10.3431 32 12V36C32 37.6569 30.6569 39 29 39H19C17.3431 39 16 37.6569 16 36V12Z"
      className="text-cyan-500"
      fill="currentColor"
    />
    <path
      d="M9 19C9 17.3431 10.3431 16 12 16H36C37.6569 16 39 17.3431 39 19V29C39 30.6569 37.6569 32 36 32H12C10.3431 32 9 30.6569 9 29V19Z"
      className="text-blue-500"
      fill="currentColor"
    />
  </svg>
);

export default LogoIcon;
