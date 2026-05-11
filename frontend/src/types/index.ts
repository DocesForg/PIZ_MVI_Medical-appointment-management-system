export type Role = 'DOCTOR' | 'PATIENT' | 'LAB_TECH' | 'ADMIN';

export interface User {
  id: number;
  username: string;
  fullName: string;
  role: Role;
  email: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface Patient {
  id: number;
  fullName: string;
  birthDate: string;
  policyNumber: string;
  phone: string;
  email: string;
  address: string;
  registeredAt: string;
  doctorId: number;
  doctorName?: string;
}

export interface MedicalRecord {
  id: number;
  patientId: number;
  date: string;
  diagnosis: string;
  notes: string;
  doctorName: string;
}

export type PrescriptionStatus = 'ACTIVE' | 'COMPLETED' | 'CANCELLED';

export interface Prescription {
  id: number;
  patientId: number;
  patientName: string;
  doctorId: number;
  doctorName: string;
  medicationId: number;
  medicationName: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate: string;
  status: PrescriptionStatus;
  notes: string;
  createdAt: string;
}

export interface Medication {
  id: number;
  name: string;
  inn: string;
  form: string;
  contraindications: string;
  interactions: string[];
}

export type LabOrderStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CRITICAL';

export interface LabOrder {
  id: number;
  patientId: number;
  patientName: string;
  doctorId: number;
  doctorName: string;
  testType: string;
  status: LabOrderStatus;
  createdAt: string;
  completedAt?: string;
  results?: LabResult[];
}

export interface LabResult {
  id: number;
  labOrderId: number;
  parameter: string;
  value: string;
  unit: string;
  referenceRange: string;
  isCritical: boolean;
  notes: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface AuditLog {
  id: number;
  userId: number;
  username: string;
  action: string;
  entity: string;
  entityId: number;
  timestamp: string;
  details: string;
}

export interface StaffMember {
  id: number;
  username: string;
  fullName: string;
  role: Role;
  email: string;
  specialization?: string;
  isActive: boolean;
  password?: string;
}

export interface Notification {
  id: number;
  userId: number;
  message: string;
  type: 'LAB_READY' | 'PRESCRIPTION' | 'SYSTEM';
  read: boolean;
  createdAt: string;
}
