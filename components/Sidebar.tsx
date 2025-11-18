import React from 'react';
import { UserRole } from '../types';
import DashboardIcon from './icons/DashboardIcon';
import UsersIcon from './icons/UsersIcon';
import StethoscopeIcon from './icons/StethoscopeIcon';
import PatientIcon from './icons/PatientIcon';
import ServicesIcon from './icons/ServicesIcon';
import SettingsIcon from './icons/SettingsIcon';
import ChartBarIcon from './icons/ChartBarIcon';
import AppointmentsIcon from './icons/AppointmentsIcon';
import BillingIcon from './icons/BillingIcon';
import PharmacyIcon from './icons/PharmacyIcon';
import MedicalRecordIcon from './icons/MedicalRecordIcon';
import BriefcaseIcon from './icons/BriefcaseIcon';

interface SidebarProps {
  role: UserRole;
  activeView?: string;
  onNavigate?: (view: string) => void;
}

const NavLink: React.FC<{ href: string; icon: React.ReactNode; label: string; active?: boolean; onClick?: React.MouseEventHandler<HTMLAnchorElement> }> = ({ href, icon, label, active = false, onClick }) => (
  <li>
    <a
      href={href}
      onClick={onClick}
      className={`flex items-center px-6 py-3 transition-colors duration-200 ${
        active
          ? 'bg-light-blue border-r-4 border-primary text-primary font-semibold'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
      }`}
    >
      <span className="mr-3">{icon}</span>
      <span>{label}</span>
    </a>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ role, activeView, onNavigate }) => {
  const getTitle = () => {
    switch (role) {
      case UserRole.Admin: return 'Admin Panel';
      case UserRole.Management: return 'Management Panel';
      case UserRole.Doctor: return 'Doctor Panel';
      case UserRole.Receptionist: return 'Receptionist Panel';
      case UserRole.Pharmacist: return 'Pharmacy Panel';
      case UserRole.Patient: return 'Patient Portal';
      default: return 'Panel';
    }
  };
  
  const handleNavClick = (view: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate?.(view);
  };
  
  const renderNav = () => {
    switch(role) {
      case UserRole.Admin:
        return (
          <>
            <NavLink href="#" onClick={handleNavClick('dashboard')} icon={<DashboardIcon />} label="Dashboard" active={activeView === 'dashboard'} />
            <NavLink href="#" onClick={handleNavClick('users')} icon={<UsersIcon />} label="User Management" active={activeView === 'users'} />
            <NavLink href="#" onClick={handleNavClick('doctors')} icon={<StethoscopeIcon />} label="Doctor Management" active={activeView === 'doctors'} />
            <NavLink href="#" onClick={handleNavClick('patients')} icon={<PatientIcon />} label="Patient Details" active={activeView === 'patients'} />
            <NavLink href="#" onClick={handleNavClick('services')} icon={<ServicesIcon />} label="Services" active={activeView === 'services'} />
            <NavLink href="#" onClick={handleNavClick('inventory')} icon={<PharmacyIcon />} label="Inventory" active={activeView === 'inventory'} />
            <NavLink href="#" onClick={handleNavClick('settings')} icon={<SettingsIcon />} label="System Configuration" active={activeView === 'settings'} />
          </>
        );
      case UserRole.Management:
        return (
          <>
            <NavLink href="#" onClick={handleNavClick('dashboard')} icon={<PatientIcon />} label="Patient Management" active={activeView === 'dashboard'} />
            <NavLink href="#" onClick={handleNavClick('reporting')} icon={<ChartBarIcon />} label="Reporting" active={activeView === 'reporting'} />
            <NavLink href="#" onClick={handleNavClick('financials')} icon={<BillingIcon />} label="Financials" active={activeView === 'financials'} />
            <NavLink href="#" onClick={handleNavClick('hr')} icon={<BriefcaseIcon />} label="HR & Payroll" active={activeView === 'hr'} />
          </>
        );
      case UserRole.Doctor:
        return <NavLink href="#" icon={<DashboardIcon />} label="Dashboard" active />;
      case UserRole.Receptionist:
        return (
          <>
            <NavLink href="#" onClick={handleNavClick('dashboard')} icon={<DashboardIcon />} label="Dashboard" active={activeView === 'dashboard'} />
            <NavLink href="#" onClick={handleNavClick('appointments')} icon={<AppointmentsIcon />} label="Appointments" active={activeView === 'appointments'} />
            <NavLink href="#" onClick={handleNavClick('patients')} icon={<PatientIcon />} label="Patients" active={activeView === 'patients'} />
            <NavLink href="#" onClick={handleNavClick('billing')} icon={<BillingIcon />} label="Billing" active={activeView === 'billing'} />
          </>
        );
       case UserRole.Pharmacist:
        return (
          <>
            <NavLink href="#" onClick={handleNavClick('dashboard')} icon={<DashboardIcon />} label="Dashboard" active={activeView === 'dashboard'} />
            <NavLink href="#" onClick={handleNavClick('dispensing')} icon={<ServicesIcon />} label="Dispensing" active={activeView === 'dispensing'} />
            <NavLink href="#" onClick={handleNavClick('inventory')} icon={<PharmacyIcon />} label="Inventory" active={activeView === 'inventory'} />
          </>
        );
      case UserRole.Patient:
        return (
            <>
                <NavLink href="#" onClick={handleNavClick('dashboard')} icon={<DashboardIcon />} label="Dashboard" active={activeView === 'dashboard'} />
                <NavLink href="#" onClick={handleNavClick('records')} icon={<MedicalRecordIcon />} label="My Records" active={activeView === 'records'} />
                <NavLink href="#" onClick={handleNavClick('appointments')} icon={<AppointmentsIcon />} label="Appointments" active={activeView === 'appointments'} />
            </>
        );
      default:
        return <NavLink href="#" icon={<DashboardIcon />} label="Dashboard" active />;
    }
  };

  return (
    <aside className="w-64 bg-white shadow-md flex-shrink-0 hidden md:block">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-800">{getTitle()}</h2>
      </div>
      <nav className="mt-6">
        <ul>
          {renderNav()}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;