import { User, Doctor, Patient, Service, Appointment, InventoryItem, Prescription, UserRole, Staff, PayrollRecord } from './types';

export const initialUsers: User[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@example.com', role: UserRole.Admin, status: 'Active' },
  { id: 'u2', name: 'Manager User', email: 'manager@example.com', role: UserRole.Management, status: 'Active' },
  { id: 'u3', name: 'Receptionist User', email: 'receptionist@example.com', role: UserRole.Receptionist, status: 'Active' },
  { id: 'u4', name: 'Pharmacist User', email: 'pharmacist@example.com', role: UserRole.Pharmacist, status: 'Active' },
];

export const initialDoctors: Doctor[] = [
    { id: 'd1', name: 'Dr. Alice Martin', specialization: 'Cardiology', contact: '555-0101', schedule: 'Mon, Wed, Fri 9am-5pm' },
    { id: 'd2', name: 'Dr. Bob Johnson', specialization: 'Pediatrics', contact: '555-0102', schedule: 'Tue, Thu 10am-6pm' },
    { id: 'd3', name: 'Dr. Carol Williams', specialization: 'Neurology', contact: '555-0103', schedule: 'Mon-Fri 8am-4pm' },
];

export const initialPatients: Patient[] = [
    { 
        id: 'p1', name: 'Mark Watney', dob: '1988-05-10', gender: 'Male', contact: '555-0201', address: '123 Mars Ave, Space City', assignedDoctorId: 'd1',
        medicalHistory: { allergies: ['Peanuts'], pastIllnesses: ['Flu (2020)'], surgeries: ['Appendectomy (2015)'] },
        consultationNotes: [
            { id: 'cn1', date: '2023-10-15', doctorId: 'd1', notes: 'Patient reports chest pain.', diagnosis: 'Hypertension', treatmentPlan: 'Prescribed medication.'}
        ],
        prescriptions: [
            { id: 'presc1', date: '2023-10-15', patientId: 'p1', doctorId: 'd1', medication: 'Lisinopril', dosage: '10mg daily', status: 'Dispensed'}
        ],
    },
    { 
        id: 'p2', name: 'Beth Johanssen', dob: '1991-11-22', gender: 'Female', contact: '555-0202', address: '456 Jupiter St, Astro Town', assignedDoctorId: 'd2',
        medicalHistory: { allergies: [], pastIllnesses: [], surgeries: [] },
        consultationNotes: [],
        prescriptions: [],
    },
];

export const initialServices: Service[] = [
  { id: 's1', name: 'General Consultation', price: 75 }, 
  { id: 's2', name: 'Cardiology Check-up', price: 150 }, 
  { id: 's3', name: 'Neurology Consultation', price: 200 }, 
  { id: 's4', name: 'Pediatric Care', price: 60 }, 
  { id: 's5', name: 'X-Ray & Imaging', price: 120 },
];

export const initialAppointments: Appointment[] = [
    { id: 'app1', patientId: 'p1', doctorId: 'd1', date: new Date().toISOString(), reason: 'Follow-up', status: 'Confirmed' },
    { id: 'app2', patientId: 'p2', doctorId: 'd2', date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(), reason: 'Check-up', status: 'Scheduled' },
];

export const initialInventory: InventoryItem[] = [
    { id: 'inv1', name: 'Lisinopril', quantity: 100, reorderPoint: 20, expiryDate: '2025-12-31' },
    { id: 'inv2', name: 'Amoxicillin', quantity: 50, reorderPoint: 15, expiryDate: '2024-10-31' },
    { id: 'inv3', name: 'Ibuprofen', quantity: 200, reorderPoint: 50, expiryDate: '2026-01-31' },
];

export const initialPrescriptions: Prescription[] = [
    { id: 'presc2', date: '2023-11-01', patientId: 'p2', doctorId: 'd2', medication: 'Amoxicillin', dosage: '500mg thrice daily', status: 'Pending'}
];

// Derive staff from users and doctors to populate the HR module
const derivedStaff: Staff[] = [
  ...initialUsers
    .filter(u => u.role !== UserRole.Patient)
    .map(u => ({
      id: u.id,
      name: u.name,
      position: UserRole[u.role],
      salary: u.role === UserRole.Management ? 80000 : (u.role === UserRole.Admin ? 75000 : 50000),
      status: 'Active' as 'Active' | 'On Leave'
    })),
  ...initialDoctors.map(d => ({
    id: d.id,
    name: d.name,
    position: d.specialization,
    salary: 150000,
    status: 'Active' as 'Active' | 'On Leave'
  }))
];

export const initialStaff: Staff[] = derivedStaff;

export const initialPayrollRecords: PayrollRecord[] = [
  { id: 'pay1', staffId: 'd1', month: '2023-10', grossPay: 12500, deductions: 2500, netPay: 10000, status: 'Paid' },
  { id: 'pay2', staffId: 'u2', month: '2023-10', grossPay: 6666, deductions: 1333, netPay: 5333, status: 'Paid' }
];
