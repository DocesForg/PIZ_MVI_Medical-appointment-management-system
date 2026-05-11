import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pill, Calendar, User, Clock } from 'lucide-react';
import { prescriptionsApi } from '../../api/endpoints';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../auth/AuthContext';
import type { Prescription, PrescriptionStatus } from '../../types';

const statusConfig: Record<PrescriptionStatus, { label: string; variant: 'success' | 'warning' | 'error' }> = {
  ACTIVE: { label: 'Активно', variant: 'success' },
  COMPLETED: { label: 'Выполнено', variant: 'warning' },
  CANCELLED: { label: 'Отменено', variant: 'error' },
};

export function PrescriptionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hasRole } = useAuth();
  const [prescription, setPrescription] = useState<Prescription | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!id) return;
    prescriptionsApi.getById(Number(id))
      .then(({ data }) => setPrescription(data))
      .catch(() => navigate('/prescriptions'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const updateStatus = async (status: PrescriptionStatus) => {
    if (!prescription) return;
    setUpdating(true);
    try {
      const { data } = await prescriptionsApi.updateStatus(prescription.id, status);
      setPrescription(data);
    } catch { /* ignore */ }
    finally { setUpdating(false); }
  };

  if (loading || !prescription) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  const config = statusConfig[prescription.status];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <button
        onClick={() => navigate('/prescriptions')}
        className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={16} />
        Назад к списку
      </button>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Назначение #{prescription.id}</h1>
            <StatusBadge label={config.label} variant={config.variant} />
          </div>
          {hasRole(['DOCTOR']) && prescription.status === 'ACTIVE' && (
            <div className="flex gap-2">
              <button
                onClick={() => updateStatus('COMPLETED')}
                disabled={updating}
                className="px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors"
              >
                Выполнено
              </button>
              <button
                onClick={() => updateStatus('CANCELLED')}
                disabled={updating}
                className="px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200 transition-colors"
              >
                Отменить
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <User size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Пациент</p>
                <p className="text-sm font-medium text-gray-900">{prescription.patientName}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Pill size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Препарат</p>
                <p className="text-sm font-medium text-gray-900">{prescription.medicationName}</p>
                <p className="text-xs text-gray-500 mt-0.5">{prescription.dosage}, {prescription.frequency}</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Период</p>
                <p className="text-sm font-medium text-gray-900">{prescription.startDate} -- {prescription.endDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Назначил</p>
                <p className="text-sm font-medium text-gray-900">{prescription.doctorName}</p>
                <p className="text-xs text-gray-500 mt-0.5">{prescription.createdAt}</p>
              </div>
            </div>
          </div>
        </div>

        {prescription.notes && (
          <div className="mt-6 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-1">Примечания</p>
            <p className="text-sm text-gray-700">{prescription.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
