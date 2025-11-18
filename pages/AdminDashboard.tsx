import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import StethoscopeIcon from '../components/icons/StethoscopeIcon';
import UsersIcon from '../components/icons/UsersIcon';
import AppointmentsIcon from '../components/icons/AppointmentsIcon';
import ApprovalsIcon from '../components/icons/ApprovalsIcon';
import PlusIcon from '../components/icons/PlusIcon';
import EditIcon from '../components/icons/EditIcon';
import TrashIcon from '../components/icons/TrashIcon';
import PatientIcon from '../components/icons/PatientIcon';
import Modal from '../components/Modal';
import { User, Doctor, Service, Patient, UserRole, UserStatus, InventoryItem } from '../types';
import Input from '../components/Input';
import PharmacyIcon from '../components/icons/PharmacyIcon';

interface AdminDashboardProps {
  activeView: string;
  users: User[];
  doctors: Doctor[];
  patients: Patient[];
  services: Service[];
  inventory: InventoryItem[];
  onSaveUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
  onSaveDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (doctorId: string) => void;
  onSaveService: (service: Service) => void;
  onDeleteService: (serviceId: string) => void;
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <Card className="flex items-center p-4 sm:p-5">
    <div className="mr-4 rounded-full bg-light-blue p-3">
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </Card>
);

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  activeView, users, doctors, patients, services, inventory, 
  onSaveUser, onDeleteUser, onSaveDoctor, onDeleteDoctor, onSaveService, onDeleteService 
}) => {
  const [isUserModalOpen, setUserModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [isDoctorModalOpen, setDoctorModalOpen] = useState(false);
  const [currentDoctor, setCurrentDoctor] = useState<Doctor | null>(null);
  
  const [isServiceModalOpen, setServiceModalOpen] = useState(false);
  const [currentService, setCurrentService] = useState<Service | null>(null);

  const [isPatientModalOpen, setPatientModalOpen] = useState(false);
  const [currentPatient, setCurrentPatient] = useState<Patient | null>(null);
  
  const handleOpenUserModal = (user: User | null) => {
    setCurrentUser(user);
    setUserModalOpen(true);
  };
  
  const handleOpenDoctorModal = (doctor: Doctor | null) => {
    setCurrentDoctor(doctor);
    setDoctorModalOpen(true);
  };

  const handleOpenServiceModal = (service: Service | null) => {
    setCurrentService(service);
    setServiceModalOpen(true);
  };
  
  const handleOpenPatientModal = (patient: Patient) => {
    setCurrentPatient(patient);
    setPatientModalOpen(true);
  };

  const getTitle = () => {
    switch (activeView) {
      case 'users': return 'User Management';
      case 'doctors': return 'Doctor Management';
      case 'patients': return 'Patient Details';
      case 'services': return 'Services Management';
      case 'inventory': return 'Inventory Overview';
      case 'settings': return 'System Configuration';
      case 'dashboard':
      default:
        return 'Admin Dashboard';
    }
  };

  const renderContent = () => {
    const userManagementSection = (
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-700">User Accounts</h2>
          <Button size="small" onClick={() => handleOpenUserModal(null)}><PlusIcon className="h-5 w-5 mr-2" />Add User</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-3 font-medium text-gray-600">Name</th>
                <th className="p-3 font-medium text-gray-600">Role</th>
                <th className="p-3 font-medium text-gray-600">Status</th>
                <th className="p-3 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="p-3"><div className="font-medium">{user.name}</div><div className="text-sm text-gray-500">{user.email}</div></td>
                  <td className="p-3">{UserRole[user.role]}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{user.status}</span>
                  </td>
                  <td className="p-3">
                    <button className="p-1 text-gray-500 hover:text-primary" onClick={() => handleOpenUserModal(user)}><EditIcon /></button>
                    <button className="p-1 text-gray-500 hover:text-red-600" onClick={() => {if(window.confirm('Are you sure?')) onDeleteUser(user.id)}}><TrashIcon /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    );

    const doctorManagementSection = (
      <Card>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-700">Doctor Profiles</h2>
            <Button size="small" onClick={() => handleOpenDoctorModal(null)}><PlusIcon className="h-5 w-5 mr-2" />Add Doctor</Button>
        </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b bg-gray-50">
                        <th className="p-3 font-medium text-gray-600">Name</th>
                        <th className="p-3 font-medium text-gray-600">Specialization</th>
                        <th className="p-3 font-medium text-gray-600">Contact</th>
                        <th className="p-3 font-medium text-gray-600">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {doctors.map(doctor => (
                        <tr key={doctor.id} className="border-b hover:bg-gray-50">
                            <td className="p-3 font-medium">{doctor.name}</td>
                            <td className="p-3">{doctor.specialization}</td>
                            <td className="p-3">{doctor.contact}</td>
                            <td className="p-3">
                              <button className="p-1 text-gray-500 hover:text-primary" onClick={() => handleOpenDoctorModal(doctor)}><EditIcon /></button>
                              <button className="p-1 text-gray-500 hover:text-red-600" onClick={() => {if(window.confirm('Are you sure?')) onDeleteDoctor(doctor.id)}}><TrashIcon /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </Card>
    );

    const servicesManagementSection = (
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-700">Hospital Services</h2>
          <Button size="small" onClick={() => handleOpenServiceModal(null)}><PlusIcon className="h-5 w-5 mr-2"/>Add Service</Button>
        </div>
        <ul className="space-y-3">
          {services.map(service => (
            <li key={service.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg group">
              <div>
                <span className="text-gray-700 font-medium">{service.name}</span>
                <span className="text-sm text-gray-500 ml-2">${service.price.toFixed(2)}</span>
              </div>
              <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-gray-400 hover:text-primary" onClick={() => handleOpenServiceModal(service)}><EditIcon className="h-4 w-4"/></button>
                  <button className="text-gray-400 hover:text-red-500" onClick={() => {if(window.confirm('Are you sure?')) onDeleteService(service.id)}}><TrashIcon className="h-4 w-4"/></button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    );
    
    const patientDetailsSection = (
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-700">Patient Records</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">A summary of recent patient records. Admins can view details.</p>
        <ul className="space-y-3">
            {patients.slice(0, 5).map(patient => ( // Show first 5 for brevity
                <li key={patient.id} className="flex items-center p-3 hover:bg-gray-50 rounded-lg">
                    <div className="p-2 bg-light-blue rounded-full mr-4"><PatientIcon className="h-6 w-6 text-primary"/></div>
                    <div className="flex-grow">
                        <p className="font-semibold text-gray-800">{patient.name} <span className="text-sm font-normal text-gray-500">(ID: {patient.id})</span></p>
                        <p className="text-sm text-gray-500">DOB: {patient.dob}</p>
                    </div>
                    <Button size="small" onClick={() => handleOpenPatientModal(patient)}>View</Button>
                </li>
            ))}
        </ul>
      </Card>
    );
    
    const inventorySection = (
      <Card>
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Inventory Overview</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-3 font-medium text-gray-600">Medication</th>
                <th className="p-3 font-medium text-gray-600">Quantity</th>
                <th className="p-3 font-medium text-gray-600">Reorder At</th>
                <th className="p-3 font-medium text-gray-600">Expiry</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(item => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{item.name}</td>
                  <td className="p-3">{item.quantity}</td>
                  <td className="p-3">{item.reorderPoint}</td>
                  <td className="p-3">{item.expiryDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    );

    const systemConfigurationSection = (
      <Card>
          <h2 className="text-xl font-semibold text-gray-700">System Configuration</h2>
          <p className="mt-4 text-gray-500">System settings, master data management, and other administrative configurations will be available here in a future update.</p>
      </Card>
    );

    const dashboardOverview = (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Doctors" value={String(doctors.length)} icon={<StethoscopeIcon className="h-8 w-8 text-primary" />} />
          <StatCard title="Total Patients" value={String(patients.length)} icon={<UsersIcon className="h-8 w-8 text-green-500" />} />
          <StatCard title="Total Users" value={String(users.length)} icon={<UsersIcon className="h-8 w-8 text-blue-500" />} />
          <StatCard title="Inventory Items" value={String(inventory.length)} icon={<PharmacyIcon className="h-8 w-8 text-yellow-500" />} />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            {userManagementSection}
            {doctorManagementSection}
          </div>
          <div className="xl:col-span-1 space-y-8">
            {servicesManagementSection}
            {patientDetailsSection}
          </div>
        </div>
      </>
    );

    switch (activeView) {
      case 'users': return <div className="max-w-4xl mx-auto">{userManagementSection}</div>;
      case 'doctors': return <div className="max-w-4xl mx-auto">{doctorManagementSection}</div>;
      case 'patients': return <div className="max-w-3xl mx-auto">{patientDetailsSection}</div>;
      case 'services': return <div className="max-w-3xl mx-auto">{servicesManagementSection}</div>;
      case 'inventory': return <div className="max-w-4xl mx-auto">{inventorySection}</div>;
      case 'settings': return <div className="max-w-3xl mx-auto">{systemConfigurationSection}</div>;
      case 'dashboard':
      default:
        return dashboardOverview;
    }
  };


  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">{getTitle()}</h1>
      {renderContent()}
      <UserFormModal isOpen={isUserModalOpen} user={currentUser} onSave={onSaveUser} onClose={() => setUserModalOpen(false)} />
      <DoctorFormModal isOpen={isDoctorModalOpen} doctor={currentDoctor} onSave={onSaveDoctor} onClose={() => setDoctorModalOpen(false)} />
      <ServiceFormModal isOpen={isServiceModalOpen} service={currentService} onSave={onSaveService} onClose={() => setServiceModalOpen(false)} />
      {currentPatient && <PatientDetailsModal isOpen={isPatientModalOpen} patient={currentPatient} onClose={() => setPatientModalOpen(false)} />}
    </div>
  );
};

const UserFormModal: React.FC<{ isOpen: boolean; user: User | null; onSave: (user: User) => void; onClose: () => void; }> = ({ isOpen, user, onSave, onClose }) => {
  const [formData, setFormData] = useState<Omit<User, 'id'>>({ name: '', email: '', role: UserRole.Patient, status: 'Active' });

  React.useEffect(() => {
    if (user) {
      setFormData({ name: user.name, email: user.email, role: user.role, status: user.status });
    } else {
      setFormData({ name: '', email: '', role: UserRole.Patient, status: 'Active' });
    }
  }, [user, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'role' ? parseInt(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: user?.id || '' });
    onClose();
  };

  return (
    <Modal title={user ? "Edit User" : "Add User"} isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Name" name="name" value={formData.name} onChange={handleChange} required />
        <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
        <div>
          <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <select id="role" name="role" value={formData.role} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary">
            {Object.keys(UserRole).filter(key => isNaN(Number(key)) && key !== 'None').map((role) => (
              <option key={role} value={UserRole[role as keyof typeof UserRole]}>{role}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select id="status" name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary">
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Modal>
  );
};

const DoctorFormModal: React.FC<{ isOpen: boolean; doctor: Doctor | null; onSave: (doctor: Doctor) => void; onClose: () => void; }> = ({ isOpen, doctor, onSave, onClose }) => {
  const [formData, setFormData] = useState<Omit<Doctor, 'id'>>({ name: '', specialization: '', contact: '', schedule: '' });

  React.useEffect(() => {
    setFormData(doctor ? { ...doctor } : { name: '', specialization: '', contact: '', schedule: 'Mon-Fri 9am-5pm' });
  }, [doctor, isOpen]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: doctor?.id || '' });
    onClose();
  };

  return (
    <Modal title={doctor ? "Edit Doctor" : "Add Doctor"} isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Name" name="name" value={formData.name} onChange={handleChange} required />
        <Input label="Specialization" name="specialization" value={formData.specialization} onChange={handleChange} required />
        <Input label="Contact" name="contact" value={formData.contact} onChange={handleChange} required />
        <Input label="Schedule" name="schedule" value={formData.schedule} onChange={handleChange} placeholder="e.g., Mon-Fri 9am-5pm" required />
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Modal>
  );
};

const ServiceFormModal: React.FC<{ isOpen: boolean; service: Service | null; onSave: (service: Service) => void; onClose: () => void; }> = ({ isOpen, service, onSave, onClose }) => {
  const [formData, setFormData] = useState<Omit<Service, 'id'>>({ name: '', price: 0 });
  
  React.useEffect(() => {
    setFormData(service ? { name: service.name, price: service.price } : { name: '', price: 0 });
  }, [service, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: service?.id || '' });
    onClose();
  };

  return (
    <Modal title={service ? "Edit Service" : "Add Service"} isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Service Name" name="name" value={formData.name} onChange={handleChange} required />
        <Input label="Price" name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} required />
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Modal>
  );
};

const PatientDetailsModal: React.FC<{ isOpen: boolean; patient: Patient; onClose: () => void; }> = ({ isOpen, patient, onClose }) => {
  return (
    <Modal title={`Details for ${patient.name}`} isOpen={isOpen} onClose={onClose}>
      <div className="space-y-4 text-sm">
        <p><strong>Patient ID:</strong> {patient.id}</p>
        <p><strong>Date of Birth:</strong> {patient.dob}</p>
        <p><strong>Gender:</strong> {patient.gender}</p>
        <p><strong>Contact:</strong> {patient.contact}</p>
        <p><strong>Address:</strong> {patient.address}</p>
        
        <div className="pt-2">
            <h3 className="font-semibold text-gray-700 border-b pb-1 mb-2">Medical History</h3>
            <p><strong>Allergies:</strong> {patient.medicalHistory.allergies.join(', ') || 'None'}</p>
            <p><strong>Past Illnesses:</strong> {patient.medicalHistory.pastIllnesses.join(', ') || 'None'}</p>
            <p><strong>Surgeries:</strong> {patient.medicalHistory.surgeries.join(', ') || 'None'}</p>
        </div>
        
        <div className="flex justify-end pt-4">
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </Modal>
  );
};

export default AdminDashboard;
