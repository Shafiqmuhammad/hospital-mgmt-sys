import React, { useState } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { Doctor, Patient, Appointment, InventoryItem, ConsultationNote, Prescription } from '../types';
import Modal from '../components/Modal';

interface DoctorDashboardProps {
    doctor: Doctor;
    patients: Patient[];
    appointments: Appointment[];
    inventory: InventoryItem[];
    onAddConsultationNote: (patientId: string, note: Omit<ConsultationNote, 'id'>) => void;
    onAddPrescription: (prescription: Omit<Prescription, 'id'>) => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ doctor, patients, appointments, inventory, onAddConsultationNote, onAddPrescription }) => {
    const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isPrescriptionModalOpen, setPrescriptionModalOpen] = useState(false);

    const today = new Date().toISOString().split('T')[0];
    const todaysAppointments = appointments.filter(a => a.date.startsWith(today) && (a.status === 'Scheduled' || a.status === 'Confirmed' || a.status === 'CheckedIn'));

    const filteredPatients = patients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const handleSelectPatient = (patient: Patient) => {
        setSelectedPatient(patient);
    };

    const PatientConsultationView = () => {
        const [activeTab, setActiveTab] = useState('consultation');
        const [notes, setNotes] = useState('');
        const [diagnosis, setDiagnosis] = useState('');
        const [treatmentPlan, setTreatmentPlan] = useState('');

        if (!selectedPatient) return null;

        const handleSaveNote = (e: React.FormEvent) => {
            e.preventDefault();
            const newNote: Omit<ConsultationNote, 'id'> = {
                date: new Date().toISOString().split('T')[0],
                doctorId: doctor.id,
                notes,
                diagnosis,
                treatmentPlan,
            };
            onAddConsultationNote(selectedPatient.id, newNote);
            setNotes('');
            setDiagnosis('');
            setTreatmentPlan('');
            // Refresh patient view
            setSelectedPatient(prev => prev ? { ...prev, consultationNotes: [...prev.consultationNotes, { ...newNote, id: 'temp' }] } : null);
        };
        
        return (
            <Card className="h-full flex flex-col">
                <div className="flex justify-between items-center pb-4 border-b">
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-800">{selectedPatient.name}</h2>
                        <p className="text-gray-500">DOB: {selectedPatient.dob} | Gender: {selectedPatient.gender}</p>
                    </div>
                    <Button onClick={() => setSelectedPatient(null)}>Close</Button>
                </div>
                <div className="flex-grow overflow-y-auto">
                    <div className="border-b">
                        <nav className="flex space-x-4 p-2">
                           {['consultation', 'history', 'prescriptions'].map(tab => (
                               <button key={tab} onClick={() => setActiveTab(tab)} className={`px-3 py-2 font-medium text-sm rounded-md ${activeTab === tab ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
                                   {tab.charAt(0).toUpperCase() + tab.slice(1)}
                               </button>
                           ))}
                        </nav>
                    </div>
                    <div className="p-4">
                        {activeTab === 'consultation' && (
                            <form onSubmit={handleSaveNote} className="space-y-4">
                                <h3 className="font-semibold text-lg">New Consultation Note</h3>
                                <Input label="Diagnosis" name="diagnosis" value={diagnosis} onChange={e => setDiagnosis(e.target.value)} required />
                                <div><label className="block text-sm font-medium text-gray-700">Notes</label><textarea value={notes} onChange={e => setNotes(e.target.value)} rows={4} className="w-full mt-1 border border-gray-300 rounded-lg p-2" /></div>
                                <div><label className="block text-sm font-medium text-gray-700">Treatment Plan</label><textarea value={treatmentPlan} onChange={e => setTreatmentPlan(e.target.value)} rows={3} className="w-full mt-1 border border-gray-300 rounded-lg p-2" /></div>
                                <div className="flex justify-end space-x-3">
                                    <Button type="button" onClick={() => setPrescriptionModalOpen(true)}>Add Prescription</Button>
                                    <Button type="submit">Save Note</Button>
                                </div>
                            </form>
                        )}
                        {activeTab === 'history' && (
                            <div className="space-y-4">
                                {selectedPatient.consultationNotes.slice().reverse().map(note => (
                                    <div key={note.id} className="p-3 bg-gray-50 rounded-lg">
                                        <p className="font-semibold">{note.date} - {doctor.name}</p>
                                        <p><strong>Diagnosis:</strong> {note.diagnosis}</p>
                                        <p><strong>Notes:</strong> {note.notes}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        {activeTab === 'prescriptions' && (
                             <div className="space-y-4">
                                {selectedPatient.prescriptions.map(p => (
                                    <div key={p.id} className="p-3 bg-gray-50 rounded-lg flex justify-between">
                                       <div>
                                            <p className="font-semibold">{p.medication} - {p.dosage}</p>
                                            <p className="text-sm text-gray-500">Prescribed on {p.date}</p>
                                       </div>
                                       <span className={`px-2 py-1 text-xs font-semibold rounded-full self-start ${p.status === 'Dispensed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{p.status}</span>
                                    </div>
                                ))}
                             </div>
                        )}
                    </div>
                </div>
            </Card>
        );
    }
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Doctor Dashboard</h1>
            <p className="text-gray-600 mb-6">Welcome, {doctor.name}</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{ height: 'calc(100vh - 12rem)'}}>
                <div className="lg:col-span-1 flex flex-col space-y-6 overflow-y-auto">
                    <Card>
                        <h2 className="text-xl font-semibold mb-4">Today's Appointments</h2>
                        <ul className="space-y-3">
                            {todaysAppointments.map(app => {
                                const patient = patients.find(p => p.id === app.patientId);
                                return <li key={app.id} className="p-2 hover:bg-gray-50 rounded-md">
                                    <p className="font-medium">{patient?.name}</p>
                                    <p className="text-sm text-gray-500">{new Date(app.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {app.reason}</p>
                                </li>
                            })}
                        </ul>
                    </Card>
                    <Card className="flex-grow flex flex-col">
                        <h2 className="text-xl font-semibold mb-4">My Patients</h2>
                        <Input label="Search Patients" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search patients..." />
                        <ul className="space-y-2 mt-4 overflow-y-auto flex-grow">
                            {filteredPatients.map(p => (
                                <li key={p.id} onClick={() => handleSelectPatient(p)} className={`p-2 rounded-md cursor-pointer ${selectedPatient?.id === p.id ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>
                                    {p.name}
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>
                <div className="lg:col-span-2 overflow-y-auto">
                    {selectedPatient ? <PatientConsultationView /> : (
                        <Card className="h-full flex items-center justify-center">
                            <p className="text-gray-500">Select a patient to view their records.</p>
                        </Card>
                    )}
                </div>
            </div>
            {selectedPatient && <PrescriptionModal isOpen={isPrescriptionModalOpen} patient={selectedPatient} doctor={doctor} inventory={inventory} onSave={onAddPrescription} onClose={() => setPrescriptionModalOpen(false)} />}
        </div>
    );
};

const PrescriptionModal: React.FC<{ isOpen: boolean; patient: Patient; doctor: Doctor; inventory: InventoryItem[]; onSave: (p: Omit<Prescription, 'id'>) => void; onClose: () => void;}> = ({ isOpen, patient, doctor, inventory, onSave, onClose }) => {
    const [medication, setMedication] = useState(inventory[0]?.name || '');
    const [dosage, setDosage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            date: new Date().toISOString().split('T')[0],
            patientId: patient.id,
            doctorId: doctor.id,
            medication,
            dosage,
            status: 'Pending'
        });
        onClose();
        setDosage('');
    };

    return (
        <Modal title={`New Prescription for ${patient.name}`} isOpen={isOpen} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Medication</label>
                    <select value={medication} onChange={e => setMedication(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg">
                        {inventory.filter(i => i.quantity > 0).map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
                    </select>
                </div>
                <Input label="Dosage" value={dosage} onChange={e => setDosage(e.target.value)} placeholder="e.g., 1 tablet, twice a day" required />
                <div className="flex justify-end space-x-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Issue Prescription</Button>
                </div>
            </form>
        </Modal>
    );
};

export default DoctorDashboard;