import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Pill, Calendar, User, Clock, ClipboardList } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { prescriptionsApi, patientsApi } from '../../api/endpoints';
import { StatusBadge } from '../../components/StatusBadge';
import type { Prescription, PrescriptionStatus, Patient } from '../../types';

const statusConfig: Record<PrescriptionStatus, { label: string; variant: 'success' | 'warning' | 'error' }> = {
  ACTIVE: { label: 'Активно', variant: 'success' },
  COMPLETED: { label: 'Выполнено', variant: 'warning' },
  CANCELLED: { label: 'Отменено', variant: 'error' },
};

export function PatientDashboardPage() {
  const { user } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [patientRecord, setPatientRecord] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      patientsApi.getMe(),
      prescriptionsApi.getAll(),
    ]).then(([patientRes, prescRes]) => {
      if (patientRes.status === 'fulfilled') setPatientRecord(patientRes.value.data);
      if (prescRes.status === 'fulfilled') setPrescriptions(prescRes.value.data);
      setLoading(false);
    });
  }, []);

  const activePrescriptions = prescriptions.filter(p => p.status === 'ACTIVE');
  const completedPrescriptions = prescriptions.filter(p => p.status !== 'ACTIVE');
  const doctorName = patientRecord?.doctorName || activePrescriptions[0]?.doctorName || prescriptions[0]?.doctorName;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Здравствуйте, {user?.fullName}
        </h1>
        <p className="text-gray-500 mt-1">Ваши медицинские назначения</p>
      </div>

      {/* Doctor info card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
            <User size={24} className="text-teal-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Ваш лечащий врач</p>
            {doctorName ? (
              <p className="text-lg font-semibold text-gray-900 mt-0.5">{doctorName}</p>
            ) : (
              <p className="text-sm text-gray-400 mt-0.5">Врач будет назначен при первом обращении</p>
            )}
          </div>
        </div>
      </div>

      {/* Active prescriptions */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <ClipboardList size={20} className="text-teal-600" />
          <h2 className="text-lg font-semibold text-gray-900">
            Текущие назначения
          </h2>
          <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-teal-50 text-teal-700 rounded-full">
            {activePrescriptions.length}
          </span>
        </div>

        {activePrescriptions.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <Pill size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500">У вас нет текущих назначений</p>
          </div>
        ) : (
          <div className="space-y-3">
            {activePrescriptions.map(prescription => (
              <PrescriptionCard key={prescription.id} prescription={prescription} />
            ))}
          </div>
        )}
      </div>

      {/* History */}
      {completedPrescriptions.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Clock size={20} className="text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-900">
              История назначений
            </h2>
          </div>
          <div className="space-y-3">
            {completedPrescriptions.map(prescription => (
              <PrescriptionCard key={prescription.id} prescription={prescription} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function PrescriptionCard({ prescription }: { prescription: Prescription }) {
  const config = statusConfig[prescription.status];

  return (
    <Link
      to={`/prescriptions/${prescription.id}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all duration-200"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Pill size={18} className="text-teal-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{prescription.medicationName}</p>
            <p className="text-xs text-gray-500 mt-0.5">
              {prescription.dosage} &middot; {prescription.frequency}
            </p>
            <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
              <Calendar size={12} />
              <span>{prescription.startDate} — {prescription.endDate}</span>
            </div>
          </div>
        </div>
        <StatusBadge label={config.label} variant={config.variant} />
      </div>
      {prescription.notes && (
        <p className="text-xs text-gray-500 mt-3 pl-13 border-t border-gray-50 pt-3">
          {prescription.notes}
        </p>
      )}
      <div className="flex items-center gap-1 mt-3 text-xs text-gray-400">
        <User size={12} />
        <span>Назначил: {prescription.doctorName}</span>
      </div>
    </Link>
  );
}
