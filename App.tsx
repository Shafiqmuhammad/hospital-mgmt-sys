import React, { useState, useCallback, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import ManagementDashboard from './pages/PatientsManagementDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import ReceptionistDashboard from './pages/ReceptionistDashboard';
import PharmacistDashboard from './pages/PharmacistDashboard';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { UserRole, User, Doctor, Patient, Service, Appointment, Invoice, Prescription, InventoryItem, MedicalHistory, ConsultationNote, Staff, PayrollRecord } from './types';
import LandingPage from './pages/LandingPage';
import { initialUsers, initialDoctors, initialPatients, initialServices, initialAppointments, initialInventory, initialPrescriptions, initialStaff, initialPayrollRecords } from './mockData';

type View = 'landing' | 'login' | 'dashboard';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>(UserRole.None);
  const [loggedInUser, setLoggedInUser] = useState<User | Doctor | Patient | null>(null);
  const [currentView, setCurrentView] = useState<View>('landing');
  const [activeView, setActiveView] = useState<string>('dashboard');

  // --- Centralized State ---
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(initialPrescriptions);
  const [staff, setStaff] = useState<Staff[]>(initialStaff);
  const [payrollRecords, setPayrollRecords] = useState<PayrollRecord[]>(initialPayrollRecords);

  useEffect(() => {
    // Reset to default dashboard view when role changes
    setActiveView('dashboard');
  }, [userRole]);

  const handleNavigateToLogin = useCallback(() => {
    setCurrentView('login');
  }, []);

  const handleLogin = useCallback((role: UserRole, username: string) => {
    setUserRole(role);
    setCurrentView('dashboard');
    // Simulate finding the logged-in user entity
    if (role === UserRole.Doctor) {
        // Simulate logging in as the first doctor to prevent crash on simple 'doctor' login
        setLoggedInUser(doctors[0] ?? null);
    } else if (role === UserRole.Patient) {
        setLoggedInUser(patients[0]); // Simulate logging in as the first patient
    } else {
        setLoggedInUser(users.find(u => u.name.toLowerCase().includes(username)) ?? null);
    }
  }, [doctors, patients, users]);

  const handleLogout = useCallback(() => {
    setUserRole(UserRole.None);
    setLoggedInUser(null);
    setCurrentView('landing');
  }, []);

  const handleBackToLanding = useCallback(() => {
    setUserRole(UserRole.None);
    setLoggedInUser(null);
    setCurrentView('landing');
  }, []);
  
  // --- Handler Functions ---
  const handleSaveUser = (userToSave: User) => {
    setUsers(prev => userToSave.id ? prev.map(u => u.id === userToSave.id ? userToSave : u) : [...prev, { ...userToSave, id: `u${Date.now()}` }]);
  };
  
  const handleDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const handleSaveDoctor = (doctorToSave: Doctor) => {
    setDoctors(prev => doctorToSave.id ? prev.map(d => d.id === doctorToSave.id ? doctorToSave : d) : [...prev, { ...doctorToSave, id: `d${Date.now()}` }]);
  };

  const handleDeleteDoctor = (doctorId: string) => {
    setDoctors(prev => prev.filter(d => d.id !== doctorId));
  };
  
  const handleSaveService = (serviceToSave: Service) => {
    setServices(prev => serviceToSave.id ? prev.map(s => s.id === serviceToSave.id ? serviceToSave : s) : [...prev, { ...serviceToSave, id: `s${Date.now()}` }]);
  };

  const handleDeleteService = (serviceId: string) => {
    setServices(prev => prev.filter(s => s.id !== serviceId));
  };
  
  const handleAddPatient = (patientToAdd: Omit<Patient, 'id' | 'consultationNotes' | 'prescriptions'>) => {
    const newPatient: Patient = {
        ...patientToAdd,
        id: `p${Date.now()}`,
        consultationNotes: [],
        prescriptions: [],
    };
    setPatients(prev => [...prev, newPatient]);
  };

  const handleUpdateAppointmentStatus = (appointmentId: string, status: Appointment['status']) => {
    const updatedAppointments = appointments.map(app => app.id === appointmentId ? { ...app, status } : app);
    setAppointments(updatedAppointments);

    // Auto-create invoice on check-out
    if (status === 'Completed') {
      const appointment = appointments.find(app => app.id === appointmentId);
      if (appointment) {
        const consultationService = services.find(s => s.name.toLowerCase().includes('consultation'));
        const newInvoice: Invoice = {
          id: `inv${Date.now()}`,
          appointmentId: appointment.id,
          patientId: appointment.patientId,
          amount: consultationService?.price || 50, // Default price
          date: new Date().toISOString().split('T')[0],
          status: 'Unpaid',
        };
        setInvoices(prev => [...prev, newInvoice]);
      }
    }
  };

  const handleAddAppointment = (appointment: Omit<Appointment, 'id'>) => {
      const newAppointment: Appointment = { ...appointment, id: `app${Date.now()}`};
      setAppointments(prev => [...prev, newAppointment]);
  };
  
  const handleUpdateInvoiceStatus = (invoiceId: string, status: Invoice['status']) => {
    setInvoices(prev => prev.map(inv => inv.id === invoiceId ? { ...inv, status } : inv));
  };
  
  const handleAddConsultationNote = (patientId: string, note: Omit<ConsultationNote, 'id'>) => {
      setPatients(prev => prev.map(p => p.id === patientId ? { ...p, consultationNotes: [...p.consultationNotes, { ...note, id: `cn${Date.now()}`}]} : p));
  };
  
  const handleAddPrescription = (prescription: Omit<Prescription, 'id'>) => {
      const newPrescription = { ...prescription, id: `presc${Date.now()}` };
      setPrescriptions(prev => [...prev, newPrescription]);
      setPatients(prev => prev.map(p => p.id === prescription.patientId ? { ...p, prescriptions: [...p.prescriptions, newPrescription] } : p));
  };

  const handleSaveInventoryItem = (itemToSave: InventoryItem) => {
      setInventory(prev => itemToSave.id ? prev.map(i => i.id === itemToSave.id ? itemToSave : i) : [...prev, { ...itemToSave, id: `invitem${Date.now()}` }]);
  };

  const handleDispensePrescription = (prescriptionId: string) => {
      const prescription = prescriptions.find(p => p.id === prescriptionId);
      if (!prescription) return;
      
      setPrescriptions(prev => prev.map(p => p.id === prescriptionId ? { ...p, status: 'Dispensed' } : p));
      setInventory(prev => prev.map(item => item.name === prescription.medication ? { ...item, quantity: item.quantity - 1 } : item));
  };

  const handleUpdateStaff = (staffToUpdate: Staff) => {
    setStaff(prev => prev.map(s => s.id === staffToUpdate.id ? staffToUpdate : s));
  };

  const handleRunPayroll = (month: string) => {
    const newPayroll: PayrollRecord[] = staff
      .filter(s => !payrollRecords.some(p => p.staffId === s.id && p.month === month))
      .map(s => {
        const grossPay = s.salary / 12;
        const deductions = grossPay * 0.20; // 20% flat deduction
        const netPay = grossPay - deductions;
        return {
          id: `pay${Date.now()}${s.id}`,
          staffId: s.id,
          month,
          grossPay,
          deductions,
          netPay,
          status: 'Pending'
        };
      });
    if (newPayroll.length > 0) {
      setPayrollRecords(prev => [...prev, ...newPayroll]);
      alert(`Payroll successfully run for ${newPayroll.length} staff members for ${month}!`);
    } else {
      alert(`Payroll for ${month} has already been run for all staff members.`);
    }
  };

  const handleUpdatePayrollStatus = (payrollId: string, status: PayrollRecord['status']) => {
    setPayrollRecords(prev => prev.map(pr => pr.id === payrollId ? { ...pr, status } : pr));
  };

  if (currentView === 'landing') {
    return <LandingPage onNavigateToLogin={handleNavigateToLogin} />;
  }

  if (currentView === 'login') {
    return <LoginPage onLogin={handleLogin} onBackToLanding={handleBackToLanding} />;
  }

  const renderDashboard = () => {
    switch (userRole) {
      case UserRole.Admin:
        return <AdminDashboard 
          activeView={activeView} 
          users={users}
          doctors={doctors}
          patients={patients}
          services={services}
          inventory={inventory}
          onSaveUser={handleSaveUser}
          onDeleteUser={handleDeleteUser}
          onSaveDoctor={handleSaveDoctor}
          onDeleteDoctor={handleDeleteDoctor}
          onSaveService={handleSaveService}
          onDeleteService={handleDeleteService}
        />;
      case UserRole.Management:
        return <ManagementDashboard 
            activeView={activeView}
            patients={patients}
            doctors={doctors}
            appointments={appointments}
            invoices={invoices}
            services={services}
            staff={staff}
            payrollRecords={payrollRecords}
            onAddPatient={handleAddPatient}
            onUpdateStaff={handleUpdateStaff}
            onRunPayroll={handleRunPayroll}
            onUpdatePayrollStatus={handleUpdatePayrollStatus}
        />;
      case UserRole.Doctor:
         const loggedInDoctor = loggedInUser as Doctor;
         if (!loggedInDoctor) {
             handleBackToLanding();
             return null;
         }
         const doctorPatients = patients.filter(p => p.assignedDoctorId === loggedInDoctor?.id);
         const doctorAppointments = appointments.filter(a => a.doctorId === loggedInDoctor?.id);
        return <DoctorDashboard 
            doctor={loggedInDoctor}
            patients={doctorPatients}
            appointments={doctorAppointments}
            inventory={inventory}
            onAddConsultationNote={handleAddConsultationNote}
            onAddPrescription={handleAddPrescription}
        />;
      case UserRole.Patient:
        const loggedInPatient = loggedInUser as Patient;
        const patientAppointments = appointments.filter(a => a.patientId === loggedInPatient?.id);
        return <PatientDashboard 
            patient={loggedInPatient}
            doctors={doctors}
            appointments={patientAppointments}
            onAddAppointment={handleAddAppointment}
        />;
      case UserRole.Receptionist:
        return <ReceptionistDashboard 
            patients={patients}
            doctors={doctors}
            appointments={appointments}
            invoices={invoices}
            onAddPatient={handleAddPatient}
            onAddAppointment={handleAddAppointment}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            onUpdateInvoiceStatus={handleUpdateInvoiceStatus}
        />;
      case UserRole.Pharmacist:
        return <PharmacistDashboard 
            inventory={inventory}
            prescriptions={prescriptions.filter(p => p.status === 'Pending')}
            onSaveInventoryItem={handleSaveInventoryItem}
            onDispensePrescription={handleDispensePrescription}
        />
      default:
        handleBackToLanding();
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-secondary font-sans">
      <Sidebar role={userRole} activeView={activeView} onNavigate={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onLogout={handleLogout} onBackToLanding={handleBackToLanding} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-secondary p-4 sm:p-6 md:p-8">
          {renderDashboard()}
        </main>
      </div>
    </div>
  );
};

export default App;