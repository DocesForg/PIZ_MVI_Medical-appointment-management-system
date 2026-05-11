import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { PatientDashboardPage } from './pages/dashboard/PatientDashboardPage';
import { PatientsPage } from './pages/patients/PatientsPage';
import { PatientFormPage } from './pages/patients/PatientFormPage';
import { PatientDetailPage } from './pages/patients/PatientDetailPage';
import { PrescriptionsPage } from './pages/prescriptions/PrescriptionsPage';
import { PrescriptionFormPage } from './pages/prescriptions/PrescriptionFormPage';
import { PrescriptionDetailPage } from './pages/prescriptions/PrescriptionDetailPage';
import { LaboratoryPage } from './pages/laboratory/LaboratoryPage';
import { LabOrderFormPage } from './pages/laboratory/LabOrderFormPage';
import { LabOrderDetailPage } from './pages/laboratory/LabOrderDetailPage';
import { MedicationsPage } from './pages/medications/MedicationsPage';
import { AdminPage } from './pages/admin/AdminPage';
import { DefaultRedirect } from './auth/DefaultRedirect';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<ProtectedRoute roles={['DOCTOR', 'LAB_TECH', 'ADMIN']}><DashboardPage /></ProtectedRoute>} />
            <Route path="/my-prescriptions" element={<ProtectedRoute roles={['PATIENT']}><PatientDashboardPage /></ProtectedRoute>} />

            <Route path="/patients" element={<ProtectedRoute roles={['DOCTOR', 'ADMIN']}><PatientsPage /></ProtectedRoute>} />
            <Route path="/patients/new" element={<ProtectedRoute roles={['DOCTOR', 'ADMIN']}><PatientFormPage /></ProtectedRoute>} />
            <Route path="/patients/:id" element={<ProtectedRoute roles={['DOCTOR', 'ADMIN']}><PatientDetailPage /></ProtectedRoute>} />

            <Route path="/prescriptions" element={<ProtectedRoute roles={['DOCTOR', 'ADMIN']}><PrescriptionsPage /></ProtectedRoute>} />
            <Route path="/prescriptions/new" element={<ProtectedRoute roles={['DOCTOR']}><PrescriptionFormPage /></ProtectedRoute>} />
            <Route path="/prescriptions/:id" element={<PrescriptionDetailPage />} />

            <Route path="/laboratory" element={<ProtectedRoute roles={['DOCTOR', 'LAB_TECH', 'ADMIN']}><LaboratoryPage /></ProtectedRoute>} />
            <Route path="/laboratory/new" element={<ProtectedRoute roles={['DOCTOR']}><LabOrderFormPage /></ProtectedRoute>} />
            <Route path="/laboratory/:id" element={<ProtectedRoute roles={['DOCTOR', 'LAB_TECH', 'ADMIN']}><LabOrderDetailPage /></ProtectedRoute>} />

            <Route path="/medications" element={<ProtectedRoute roles={['DOCTOR', 'ADMIN']}><MedicationsPage /></ProtectedRoute>} />

            <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><AdminPage /></ProtectedRoute>} />
          </Route>

          <Route path="*" element={<DefaultRedirect />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
