import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { Patient, Doctor, Appointment, Invoice, MedicalHistory } from '../types';
import PlusIcon from '../components/icons/PlusIcon';
import Modal from '../components/Modal';
import Input from '../components/Input';

interface ReceptionistDashboardProps {
    patients: Patient[];
    doctors: Doctor[];
    appointments: Appointment[];
    invoices: Invoice[];
    onAddPatient: (patient: Omit<Patient, 'id' | 'consultationNotes' | 'prescriptions'>) => void;
    onAddAppointment: (appointment: Omit<Appointment, 'id'>) => void;
    onUpdateAppointmentStatus: (appointmentId: string, status: Appointment['status']) => void;
    onUpdateInvoiceStatus: (invoiceId: string, status: Invoice['status']) => void;
}

const ReceptionistDashboard: React.FC<ReceptionistDashboardProps> = ({ patients, doctors, appointments, invoices, onAddPatient, onAddAppointment, onUpdateAppointmentStatus, onUpdateInvoiceStatus }) => {
    const [activeTab, setActiveTab] = useState('appointments');
    const [isPatientModalOpen, setPatientModalOpen] = useState(false);
    const [isAppointmentModalOpen, setAppointmentModalOpen] = useState(false);

    const renderContent = () => {
        switch (activeTab) {
            case 'patients':
                return <PatientManagementView patients={patients} onAddPatient={() => setPatientModalOpen(true)} />;
            case 'billing':
                return <BillingView invoices={invoices} patients={patients} onUpdateStatus={onUpdateInvoiceStatus} />;
            case 'appointments':
            default:
                return <AppointmentManagementView appointments={appointments} patients={patients} doctors={doctors} onUpdateStatus={onUpdateAppointmentStatus} onAddAppointment={() => setAppointmentModalOpen(true)} />;
        }
    };
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Receptionist Dashboard</h1>
            <div className="border-b mb-6">
                <nav className="flex space-x-2">
                    {['appointments', 'patients', 'billing'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 font-medium text-sm rounded-t-lg ${activeTab === tab ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-primary'}`}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </nav>
            </div>
            {renderContent()}
            <PatientFormModal isOpen={isPatientModalOpen} doctors={doctors} onSave={onAddPatient} onClose={() => setPatientModalOpen(false)} />
            <AppointmentFormModal isOpen={isAppointmentModalOpen} patients={patients} doctors={doctors} onSave={onAddAppointment} onClose={() => setAppointmentModalOpen(false)} />
        </div>
    );
};

const AppointmentManagementView: React.FC<{ appointments: Appointment[], patients: Patient[], doctors: Doctor[], onUpdateStatus: Function, onAddAppointment: Function }> = ({ appointments, patients, doctors, onUpdateStatus, onAddAppointment }) => (
    <Card>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Today's Appointments</h2>
            <Button size="small" onClick={() => onAddAppointment()}><PlusIcon className="mr-2"/>Schedule Appointment</Button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead><tr className="border-b"><th className="p-2">Patient</th><th className="p-2">Doctor</th><th className="p-2">Time</th><th className="p-2">Status</th><th className="p-2">Actions</th></tr></thead>
                <tbody>
                    {appointments.map(app => (
                        <tr key={app.id} className="border-b">
                            <td className="p-2">{patients.find(p=>p.id === app.patientId)?.name}</td>
                            <td className="p-2">{doctors.find(d=>d.id === app.doctorId)?.name}</td>
                            <td className="p-2">{new Date(app.date).toLocaleTimeString()}</td>
                            <td className="p-2">{app.status}</td>
                            <td className="p-2 space-x-2">
                                {app.status === 'Confirmed' && <Button size="small" onClick={() => onUpdateStatus(app.id, 'CheckedIn')}>Check-In</Button>}
                                {app.status === 'CheckedIn' && <Button size="small" onClick={() => onUpdateStatus(app.id, 'Completed')}>Check-Out</Button>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </Card>
);

const PatientManagementView: React.FC<{ patients: Patient[], onAddPatient: Function }> = ({ patients, onAddPatient }) => (
    <Card>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Patient Directory</h2>
            <Button size="small" onClick={() => onAddPatient()}><PlusIcon className="mr-2"/>Add Patient</Button>
        </div>
        {/* Simplified patient list */}
    </Card>
);

const BillingView: React.FC<{ invoices: Invoice[], patients: Patient[], onUpdateStatus: Function }> = ({ invoices, patients, onUpdateStatus }) => (
     <Card>
        <h2 className="text-xl font-semibold">Invoices</h2>
        <table className="w-full text-left mt-4">
            <thead><tr className="border-b"><th className="p-2">Invoice ID</th><th className="p-2">Patient</th><th className="p-2">Amount</th><th className="p-2">Status</th><th className="p-2">Actions</th></tr></thead>
            <tbody>
                {invoices.map(inv => (
                    <tr key={inv.id} className="border-b">
                        <td className="p-2">{inv.id}</td>
                        <td className="p-2">{patients.find(p=>p.id === inv.patientId)?.name}</td>
                        <td className="p-2">${inv.amount.toFixed(2)}</td>
                        <td className="p-2">{inv.status}</td>
                        <td className="p-2">
                            {inv.status === 'Unpaid' && <Button size="small" onClick={() => onUpdateStatus(inv.id, 'Paid')}>Mark as Paid</Button>}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </Card>
);

const PatientFormModal: React.FC<{ isOpen: boolean; doctors: Doctor[]; onSave: (patient: Omit<Patient, 'id' | 'consultationNotes' | 'prescriptions'>) => void; onClose: () => void; }> = ({ isOpen, doctors, onSave, onClose }) => {
    const initialMedicalHistory: MedicalHistory = { allergies: [], pastIllnesses: [], surgeries: [] };
    const initialFormData = { name: '', dob: '', gender: 'Male' as Patient['gender'], contact: '', address: '', assignedDoctorId: doctors[0]?.id || '', medicalHistory: initialMedicalHistory};
    const [formData, setFormData] = React.useState(initialFormData);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); onSave(formData); onClose();
    };

    return (
        <Modal title="Add New Patient" isOpen={isOpen} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="Full Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                {/* Simplified form for brevity */}
                 <div className="flex justify-end space-x-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Save Patient</Button>
                </div>
            </form>
        </Modal>
    );
};

const AppointmentFormModal: React.FC<{ isOpen: boolean; patients: Patient[]; doctors: Doctor[]; onSave: (a: Omit<Appointment, 'id'>) => void; onClose: () => void; }> = ({ isOpen, patients, doctors, onSave, onClose }) => {
    const [formData, setFormData] = useState({ patientId: patients[0]?.id || '', doctorId: doctors[0]?.id || '', date: '', reason: '' });
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ ...formData, status: 'Confirmed' });
        onClose();
    };

    return (
        <Modal title="Schedule New Appointment" isOpen={isOpen} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Simplified form */}
                <Input label="Date & Time" name="date" type="datetime-local" value={formData.date} onChange={handleChange} required />
                <Input label="Reason" name="reason" value={formData.reason} onChange={handleChange} required />
                 <div className="flex justify-end space-x-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Save</Button>
                </div>
            </form>
        </Modal>
    );
}


export default ReceptionistDashboard;
