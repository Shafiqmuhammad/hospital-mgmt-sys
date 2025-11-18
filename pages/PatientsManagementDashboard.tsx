import React from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { Patient, Doctor, Appointment, Invoice, Service, MedicalHistory, Staff, PayrollRecord } from '../types';
import PlusIcon from '../components/icons/PlusIcon';
import Modal from '../components/Modal';
import BarChart from '../components/charts/BarChart';
import PieChart from '../components/charts/PieChart';

interface ManagementDashboardProps {
    activeView: string;
    patients: Patient[];
    doctors: Doctor[];
    appointments: Appointment[];
    invoices: Invoice[];
    services: Service[];
    staff: Staff[];
    payrollRecords: PayrollRecord[];
    onAddPatient: (patient: Omit<Patient, 'id' | 'consultationNotes' | 'prescriptions'>) => void;
    onUpdateStaff: (staff: Staff) => void;
    onRunPayroll: (month: string) => void;
    onUpdatePayrollStatus: (payrollId: string, status: PayrollRecord['status']) => void;
}

const StatCard: React.FC<{ title: string; value: string; }> = ({ title, value }) => (
    <Card>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-800">{value}</p>
    </Card>
);

const ReportingView: React.FC<{ patients: Patient[], appointments: Appointment[], invoices: Invoice[], services: Service[], doctors: Doctor[] }> = ({ patients, appointments, invoices, services, doctors }) => {
    const totalRevenue = invoices.filter(inv => inv.status === 'Paid').reduce((sum, inv) => sum + inv.amount, 0);
    const accountsReceivable = invoices.filter(inv => inv.status === 'Unpaid').reduce((sum, inv) => sum + inv.amount, 0);
    const appointmentsThisMonth = appointments.filter(app => new Date(app.date).getMonth() === new Date().getMonth()).length;

    const appointmentStatusData = appointments.reduce((acc, app) => {
        acc[app.status] = (acc[app.status] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const revenueByServiceData = services.map(service => {
        const count = appointments.filter(a => a.reason.toLowerCase().includes(service.name.toLowerCase().split(' ')[0])).length;
        return { name: service.name, value: count * service.price };
    });

    const patientAgeData = patients.reduce((acc, patient) => {
        const age = new Date().getFullYear() - new Date(patient.dob).getFullYear();
        if (age < 18) acc['0-17']++;
        else if (age <= 35) acc['18-35']++;
        else if (age <= 55) acc['36-55']++;
        else acc['56+']++;
        return acc;
    }, { '0-17': 0, '18-35': 0, '36-55': 0, '56+': 0 } as Record<string, number>);

    const doctorPerformanceData = doctors.map(doctor => ({
        name: doctor.name,
        appointments: appointments.filter(a => a.doctorId === doctor.id).length
    })).sort((a,b) => b.appointments - a.appointments);

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Reporting & Analytics</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} />
                <StatCard title="Accounts Receivable" value={`$${accountsReceivable.toLocaleString()}`} />
                <StatCard title="Total Patients" value={String(patients.length)} />
                <StatCard title="Appointments This Month" value={String(appointmentsThisMonth)} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <Card><h3 className="font-semibold mb-4">Appointment Status</h3><PieChart data={Object.entries(appointmentStatusData).map(([name, value]) => ({ name, value }))} /></Card>
                <Card><h3 className="font-semibold mb-4">Revenue by Service</h3><BarChart data={revenueByServiceData} /></Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <h3 className="font-semibold mb-4">Doctor Performance</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead><tr className="border-b"><th className="p-2">Doctor</th><th className="p-2">Appointments</th></tr></thead>
                            <tbody>{doctorPerformanceData.map(d => <tr key={d.name} className="border-b"><td className="p-2">{d.name}</td><td className="p-2">{d.appointments}</td></tr>)}</tbody>
                        </table>
                    </div>
                </Card>
                <Card><h3 className="font-semibold mb-4">Patient Demographics (Age)</h3><BarChart data={Object.entries(patientAgeData).map(([name, value]) => ({ name, value }))} /></Card>
            </div>
        </div>
    );
};

const HRView: React.FC<{ staff: Staff[]; payrollRecords: PayrollRecord[]; onUpdateStaff: (staff: Staff) => void; onRunPayroll: (month: string) => void; onUpdatePayrollStatus: (payrollId: string, status: PayrollRecord['status']) => void; }> = ({ staff, payrollRecords, onUpdateStaff, onRunPayroll, onUpdatePayrollStatus }) => {
    const [isStaffModalOpen, setStaffModalOpen] = React.useState(false);
    const [currentStaff, setCurrentStaff] = React.useState<Staff | null>(null);

    const totalMonthlyPayroll = staff.reduce((sum, s) => sum + s.salary, 0) / 12;
    const pendingPayments = payrollRecords.filter(p => p.status === 'Pending').length;

    const handleEditStaff = (staffMember: Staff) => {
        setCurrentStaff(staffMember);
        setStaffModalOpen(true);
    };

    const handleRunPayrollClick = () => {
        const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM format
        if (window.confirm(`Are you sure you want to run payroll for ${currentMonth}? This cannot be undone.`)) {
            onRunPayroll(currentMonth);
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">HR & Payroll</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard title="Total Staff" value={String(staff.length)} />
                <StatCard title="Total Monthly Payroll" value={`$${totalMonthlyPayroll.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} />
                <StatCard title="Pending Payments" value={String(pendingPayments)} />
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2">
                    <Card>
                        <h2 className="text-xl font-semibold mb-4">Staff Management</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead><tr className="border-b bg-gray-50"><th className="p-3">Name</th><th className="p-3">Position</th><th className="p-3">Salary (Annual)</th><th className="p-3">Actions</th></tr></thead>
                                <tbody>
                                    {staff.map(s => (
                                        <tr key={s.id} className="border-b hover:bg-gray-50">
                                            <td className="p-3 font-medium">{s.name}</td>
                                            <td className="p-3">{s.position}</td>
                                            <td className="p-3">${s.salary.toLocaleString()}</td>
                                            <td className="p-3"><Button size="small" variant="secondary" onClick={() => handleEditStaff(s)}>Edit</Button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
                <div className="xl:col-span-1 space-y-6">
                    <Card>
                        <h2 className="text-xl font-semibold mb-4">Run Payroll</h2>
                        <Button onClick={handleRunPayrollClick}>Run Payroll for {new Date().toLocaleString('default', { month: 'long' })}</Button>
                    </Card>
                    <Card>
                        <h2 className="text-xl font-semibold mb-4">Payroll History</h2>
                        <div className="overflow-y-auto max-h-96">
                            <table className="w-full text-left">
                                <thead><tr className="border-b"><th className="p-2">Month</th><th className="p-2">Staff</th><th className="p-2">Net Pay</th><th className="p-2">Status</th></tr></thead>
                                <tbody>
                                    {payrollRecords.slice().reverse().map(pr => (
                                        <tr key={pr.id} className="border-b">
                                            <td className="p-2">{pr.month}</td>
                                            <td className="p-2 truncate" title={staff.find(s=>s.id === pr.staffId)?.name}>{staff.find(s=>s.id === pr.staffId)?.name}</td>
                                            <td className="p-2">${pr.netPay.toFixed(2)}</td>
                                            <td className="p-2">
                                                {pr.status === 'Pending' ? 
                                                <Button size="small" variant="secondary" onClick={() => onUpdatePayrollStatus(pr.id, 'Paid')}>Mark Paid</Button> :
                                                <span className="text-green-600 font-semibold">{pr.status}</span>
                                                }
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            </div>
            {currentStaff && <StaffEditModal isOpen={isStaffModalOpen} staff={currentStaff} onSave={onUpdateStaff} onClose={() => setStaffModalOpen(false)} />}
        </div>
    );
};

const StaffEditModal: React.FC<{ isOpen: boolean, staff: Staff, onSave: (staff: Staff) => void, onClose: () => void }> = ({ isOpen, staff, onSave, onClose }) => {
    const [formData, setFormData] = React.useState(staff);

    React.useEffect(() => {
        setFormData(staff);
    }, [staff]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'salary' ? parseInt(value) : value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    return (
        <Modal title={`Edit ${staff.name}`} isOpen={isOpen} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="Position" name="position" value={formData.position} onChange={handleChange} />
                <Input label="Salary (Annual)" name="salary" type="number" value={formData.salary} onChange={handleChange} />
                <div className="flex justify-end space-x-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Save Changes</Button>
                </div>
            </form>
        </Modal>
    );
};

const ManagementDashboard: React.FC<ManagementDashboardProps> = (props) => {
  const { activeView, patients, doctors, onAddPatient, appointments, invoices, services, staff, payrollRecords, onUpdateStaff, onRunPayroll, onUpdatePayrollStatus } = props;
  const [isPatientModalOpen, setPatientModalOpen] = React.useState(false);
  
  const getTitle = () => {
      switch (activeView) {
          case 'reporting': return 'Reporting & Analytics';
          case 'financials': return 'Financial Overview';
          case 'hr': return 'HR & Payroll';
          case 'dashboard':
          default:
              return 'Patient Management';
      }
  };
  
  const renderContent = () => {
    switch (activeView) {
        case 'reporting':
            return <ReportingView patients={patients} appointments={appointments} invoices={invoices} services={services} doctors={doctors} />;
        case 'financials':
            return (
                <Card>
                    <h2 className="text-2xl font-semibold text-gray-700 mb-6">Financials</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead><tr className="border-b bg-gray-50"><th className="p-3">Invoice ID</th><th className="p-3">Patient</th><th className="p-3">Amount</th><th className="p-3">Date</th><th className="p-3">Status</th></tr></thead>
                            <tbody>
                                {invoices.map(inv => (
                                    <tr key={inv.id} className="border-b">
                                        <td className="p-3">{inv.id}</td>
                                        <td className="p-3">{patients.find(p=>p.id === inv.patientId)?.name}</td>
                                        <td className="p-3">${inv.amount.toFixed(2)}</td>
                                        <td className="p-3">{inv.date}</td>
                                        <td className="p-3"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${inv.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{inv.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            );
        case 'hr':
            return <HRView staff={staff} payrollRecords={payrollRecords} onUpdateStaff={onUpdateStaff} onRunPayroll={onRunPayroll} onUpdatePayrollStatus={onUpdatePayrollStatus} />;
        case 'dashboard':
        default:
            return (
              <Card>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-semibold text-gray-700">Patients</h2>
                  <Button onClick={() => setPatientModalOpen(true)}><PlusIcon className="mr-2 h-5 w-5"/>Add Patient</Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead><tr className="border-b bg-gray-50"><th className="p-3">Name</th><th className="p-3">DOB</th><th className="p-3">Contact</th><th className="p-3">Assigned Doctor</th></tr></thead>
                    <tbody>
                      {patients.map(p => (
                        <tr key={p.id} className="border-b hover:bg-gray-50">
                          <td className="p-3 font-medium">{p.name}</td>
                          <td className="p-3">{p.dob}</td>
                          <td className="p-3">{p.contact}</td>
                          <td className="p-3">{doctors.find(d => d.id === p.assignedDoctorId)?.name || 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            );
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">{getTitle()}</h1>
      {renderContent()}
      <PatientFormModal isOpen={isPatientModalOpen} doctors={doctors} onSave={onAddPatient} onClose={() => setPatientModalOpen(false)} />
    </div>
  );
};


const PatientFormModal: React.FC<{ isOpen: boolean; doctors: Doctor[]; onSave: (patient: Omit<Patient, 'id' | 'consultationNotes' | 'prescriptions'>) => void; onClose: () => void; }> = ({ isOpen, doctors, onSave, onClose }) => {
    const initialMedicalHistory: MedicalHistory = { allergies: [], pastIllnesses: [], surgeries: [] };
    const initialFormData = { name: '', dob: '', gender: 'Male' as Patient['gender'], contact: '', address: '', assignedDoctorId: doctors[0]?.id || '', medicalHistory: initialMedicalHistory};
    const [formData, setFormData] = React.useState(initialFormData);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: value }));
    };

    const handleHistoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, medicalHistory: { ...prev.medicalHistory, [name]: value.split(',').map(s => s.trim()) } }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
        setFormData(initialFormData);
    };

    return (
        <Modal title="Add New Patient" isOpen={isOpen} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                <h3 className="font-semibold text-lg text-gray-700">Demographics</h3>
                <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
                <div className="grid grid-cols-2 gap-4">
                    <Input label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} required />
                    <div>
                        <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                        <select id="gender" name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                    </div>
                </div>
                <Input label="Contact Number" name="contact" value={formData.contact} onChange={handleChange} required />
                <Input label="Address" name="address" value={formData.address} onChange={handleChange} required />
                <div>
                    <label htmlFor="assignedDoctorId" className="block text-sm font-medium text-gray-700 mb-1">Assign Doctor</label>
                    <select id="assignedDoctorId" name="assignedDoctorId" value={formData.assignedDoctorId} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                        {doctors.map(d => <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>)}
                    </select>
                </div>
                <h3 className="font-semibold text-lg text-gray-700 pt-4">Medical History</h3>
                <Input label="Allergies (comma-separated)" name="allergies" value={formData.medicalHistory.allergies.join(', ')} onChange={handleHistoryChange} />
                <Input label="Past Illnesses (comma-separated)" name="pastIllnesses" value={formData.medicalHistory.pastIllnesses.join(', ')} onChange={handleHistoryChange} />
                <Input label="Surgeries (comma-separated)" name="surgeries" value={formData.medicalHistory.surgeries.join(', ')} onChange={handleHistoryChange} />

                <div className="flex justify-end space-x-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Save Patient</Button>
                </div>
            </form>
        </Modal>
    );
};

export default ManagementDashboard;