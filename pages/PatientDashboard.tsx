import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { Patient, Doctor, Appointment } from '../types';
import Modal from '../components/Modal';
import Input from '../components/Input';

interface PatientDashboardProps {
    patient: Patient;
    doctors: Doctor[];
    appointments: Appointment[];
    onAddAppointment: (appointment: Omit<Appointment, 'id'>) => void;
}

const PatientDashboard: React.FC<PatientDashboardProps> = ({ patient, doctors, appointments, onAddAppointment }) => {
    const [isAppointmentModalOpen, setAppointmentModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    
    const upcomingAppointments = appointments.filter(a => new Date(a.date) >= new Date() && a.status !== 'Cancelled' && a.status !== 'Completed');
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Patient Portal</h1>
            <p className="text-gray-600 mb-6">Welcome, {patient.name}</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <Card>
                        <h2 className="text-xl font-semibold mb-4">Your Information</h2>
                        <div className="space-y-2 text-sm">
                            <p><strong>Name:</strong> {patient.name}</p>
                            <p><strong>DOB:</strong> {patient.dob}</p>
                            <p><strong>Contact:</strong> {patient.contact}</p>
                            <p><strong>Address:</strong> {patient.address}</p>
                            <p><strong>Assigned Doctor:</strong> {doctors.find(d => d.id === patient.assignedDoctorId)?.name}</p>
                        </div>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Card>
                        <div className="flex justify-between items-center mb-4">
                             <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
                             <Button size="small" onClick={() => setAppointmentModalOpen(true)}>Request Appointment</Button>
                        </div>
                        <ul className="space-y-3">
                            {upcomingAppointments.map(app => (
                                <li key={app.id} className="p-3 bg-gray-50 rounded-lg">
                                    <p className="font-medium">Dr. {doctors.find(d => d.id === app.doctorId)?.name}</p>
                                    <p className="text-sm text-gray-600">{new Date(app.date).toLocaleString()}</p>
                                    <p className="text-sm text-gray-500">Reason: {app.reason}</p>
                                    <span className={`mt-1 inline-block px-2 py-1 text-xs font-semibold rounded-full ${app.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>{app.status}</span>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>
                <div className="lg:col-span-3">
                    <Card>
                        <h2 className="text-xl font-semibold mb-4">Your Health Record</h2>
                         <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold text-gray-700 border-b pb-1 mb-2">Medical History</h3>
                                <p><strong>Allergies:</strong> {patient.medicalHistory.allergies.join(', ') || 'None recorded'}</p>
                                <p><strong>Past Illnesses:</strong> {patient.medicalHistory.pastIllnesses.join(', ') || 'None recorded'}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-700 border-b pb-1 mb-2">Prescriptions</h3>
                                {patient.prescriptions.map(p => <div key={p.id} className="p-2 bg-gray-50 rounded-md mb-2">{p.medication} ({p.dosage}) - Status: {p.status}</div>)}
                            </div>
                         </div>
                    </Card>
                </div>
            </div>
            <AppointmentRequestModal isOpen={isAppointmentModalOpen} doctors={doctors} patient={patient} onSave={onAddAppointment} onClose={() => setAppointmentModalOpen(false)} />
        </div>
    );
};

const AppointmentRequestModal: React.FC<{ isOpen: boolean; doctors: Doctor[]; patient: Patient; onSave: (a: Omit<Appointment, 'id'>) => void; onClose: () => void; }> = ({ isOpen, doctors, patient, onSave, onClose }) => {
    const [formData, setFormData] = useState({ doctorId: doctors[0]?.id || '', date: '', reason: '' });
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ ...formData, patientId: patient.id, status: 'Scheduled' });
        onClose();
    };

    return (
        <Modal title="Request an Appointment" isOpen={isOpen} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Doctor</label>
                    <select name="doctorId" value={formData.doctorId} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg">
                        {doctors.map(d => <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>)}
                    </select>
                </div>
                <Input label="Preferred Date & Time" name="date" type="datetime-local" value={formData.date} onChange={handleChange} required />
                <Input label="Reason for visit" name="reason" value={formData.reason} onChange={handleChange} required />
                 <div className="flex justify-end space-x-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Submit Request</Button>
                </div>
            </form>
        </Modal>
    );
}

export default PatientDashboard;
