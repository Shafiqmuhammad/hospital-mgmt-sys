export enum UserRole {
  None,
  Admin,
  Management,
  Doctor,
  Receptionist,
  Patient,
  Nurse,
  LabTechnician,
  Pharmacist,
}

export type UserStatus = 'Active' | 'Inactive';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  contact: string;
  schedule: string; // e.g., "Mon-Fri, 9am-5pm"
}

export interface Service {
  id: string;
  name: string;
  price: number;
}

// --- EHR & Patient Types ---
export interface MedicalHistory {
  allergies: string[];
  pastIllnesses: string[];
  surgeries: string[];
}

export interface ConsultationNote {
  id: string;
  date: string;
  doctorId: string;
  notes: string;
  diagnosis: string;
  treatmentPlan: string;
}

export type PrescriptionStatus = 'Pending' | 'Dispensed';

export interface Prescription {
  id: string;
  date: string;
  patientId: string;
  doctorId: string;
  medication: string; // Should match an InventoryItem name
  dosage: string;
  status: PrescriptionStatus;
}

export interface Patient {
  id: string;
  name: string;
  dob: string; // YYYY-MM-DD
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  address: string;
  assignedDoctorId: string;
  medicalHistory: MedicalHistory;
  consultationNotes: ConsultationNote[];
  prescriptions: Prescription[];
}

// --- Appointment & Billing Types ---
export type AppointmentStatus = 'Scheduled' | 'Confirmed' | 'CheckedIn' | 'Completed' | 'Cancelled';

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string; // ISO String for date and time
  reason: string;
  status: AppointmentStatus;
}

export type InvoiceStatus = 'Unpaid' | 'Paid';

export interface Invoice {
  id:string;
  appointmentId: string;
  patientId: string;
  amount: number;
  date: string;
  status: InvoiceStatus;
}

// --- Pharmacy & Inventory Types ---
export interface InventoryItem {
    id: string;
    name: string;
    quantity: number;
    reorderPoint: number;
    expiryDate: string; // YYYY-MM-DD
}

// --- HR & Payroll Types ---
export interface Staff {
  id: string;
  name: string;
  position: string;
  salary: number;
  status: 'Active' | 'On Leave';
}

export type PayrollStatus = 'Pending' | 'Paid';

export interface PayrollRecord {
  id: string;
  staffId: string;
  month: string;
  grossPay: number;
  deductions: number;
  netPay: number;
  status: PayrollStatus;
}
