import api from './client';
import type {
  User, AuthTokens, Patient, MedicalRecord, Prescription,
  Medication, LabOrder, LabResult, AuditLog, StaffMember, Notification,
} from '../types';

// Auth
export const authApi = {
  login: (username: string, password: string) =>
    api.post<AuthTokens & { user: User }>('/auth/login', { username, password }),
  register: (data: { username: string; password: string; fullName: string; email: string; role?: string; phone?: string; policyNumber?: string; birthDate?: string }) =>
    api.post<AuthTokens & { user: User }>('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get<User>('/auth/me'),
};

// Patients
export const patientsApi = {
  getAll: () => api.get<Patient[]>('/patients'),
  getById: (id: number) => api.get<Patient>(`/patients/${id}`),
  getMe: () => api.get<Patient>('/patients/me'),
  create: (data: Omit<Patient, 'id' | 'registeredAt'>) => api.post<Patient>('/patients', data),
  update: (id: number, data: Partial<Patient>) => api.put<Patient>(`/patients/${id}`, data),
  getMedicalRecords: (patientId: number) =>
    api.get<MedicalRecord[]>(`/patients/${patientId}/records`),
  createMedicalRecord: (patientId: number, data: { diagnosis: string; notes?: string }) =>
    api.post<MedicalRecord>(`/patients/${patientId}/records`, data),
  updateMedicalRecord: (recordId: number, data: { diagnosis: string; notes?: string }) =>
    api.put<MedicalRecord>(`/patients/records/${recordId}`, data),
};

// Prescriptions
export const prescriptionsApi = {
  getAll: (params?: { patientId?: number; status?: string }) =>
    api.get<Prescription[]>('/prescriptions', { params }),
  getById: (id: number) => api.get<Prescription>(`/prescriptions/${id}`),
  create: (data: Omit<Prescription, 'id' | 'createdAt' | 'patientName' | 'doctorName' | 'medicationName'>) =>
    api.post<Prescription>('/prescriptions', data),
  updateStatus: (id: number, status: string) =>
    api.patch<Prescription>(`/prescriptions/${id}/status`, { status }),
  checkCompatibility: (patientId: number, medicationId: number) =>
    api.get<{ compatible: boolean; conflicts: string[] }>(
      `/prescriptions/check-compatibility`, { params: { patientId, medicationId } }
    ),
};

// Medications
export const medicationsApi = {
  search: (query: string) => api.get<Medication[]>('/medications/search', { params: { q: query } }),
  getAll: () => api.get<Medication[]>('/medications'),
  getById: (id: number) => api.get<Medication>(`/medications/${id}`),
};

// Laboratory
export const labApi = {
  getOrders: (params?: { status?: string; patientId?: number }) =>
    api.get<LabOrder[]>('/lab/orders', { params }),
  getOrderById: (id: number) => api.get<LabOrder>(`/lab/orders/${id}`),
  createOrder: (data: { patientId: number; testType: string; notes?: string }) =>
    api.post<LabOrder>('/lab/orders', data),
  uploadResults: (orderId: number, results: Omit<LabResult, 'id' | 'labOrderId' | 'uploadedBy' | 'uploadedAt'>[]) =>
    api.post<LabResult[]>(`/lab/orders/${orderId}/results`, { results }),
  updateStatus: (orderId: number, status: string) =>
    api.patch<LabOrder>(`/lab/orders/${orderId}/status`, { status }),
  assignToLabTech: (orderId: number) =>
    api.post<LabOrder>(`/lab/orders/${orderId}/assign`),
};

// Admin
export const adminApi = {
  getStaff: () => api.get<StaffMember[]>('/admin/staff'),
  getAllUsers: () => api.get<StaffMember[]>('/admin/users'),
  createStaff: (data: Omit<StaffMember, 'id'> & { password: string }) =>
    api.post<StaffMember>('/admin/staff', data),
  updateStaff: (id: number, data: Partial<StaffMember>) =>
    api.put<StaffMember>(`/admin/staff/${id}`, data),
  deleteUser: (id: number) =>
    api.delete(`/admin/users/${id}`),
  getAuditLogs: (params?: { userId?: number; action?: string }) =>
    api.get<AuditLog[]>('/admin/audit-logs', { params }),
  getStats: () => api.get<{ totalPatients: number; activePrescriptions: number; pendingLabs: number; staffCount: number }>('/admin/stats'),
};

// Notifications
export const notificationsApi = {
  getAll: () => api.get<Notification[]>('/notifications'),
  markRead: (id: number) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.patch('/notifications/read-all'),
};
