import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plus, Filter } from 'lucide-react';
import { prescriptionsApi } from '../../api/endpoints';
import { DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../auth/AuthContext';
import type { Prescription, PrescriptionStatus } from '../../types';

const statusConfig: Record<PrescriptionStatus, { label: string; variant: 'success' | 'warning' | 'error' }> = {
  ACTIVE: { label: 'Активно', variant: 'success' },
  COMPLETED: { label: 'Выполнено', variant: 'warning' },
  CANCELLED: { label: 'Отменено', variant: 'error' },
};

export function PrescriptionsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { hasRole } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const patientId = searchParams.get('patientId');

  useEffect(() => {
    const params: { patientId?: number; status?: string } = {};
    if (patientId) params.patientId = Number(patientId);
    if (statusFilter) params.status = statusFilter;

    prescriptionsApi.getAll(params)
      .then(({ data }) => setPrescriptions(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [patientId, statusFilter]);

  const columns = [
    { key: 'patientName', header: 'Пациент', render: (p: Prescription) => (
      <span className="font-medium text-gray-900">{p.patientName}</span>
    )},
    { key: 'medicationName', header: 'Препарат' },
    { key: 'dosage', header: 'Дозировка' },
    { key: 'frequency', header: 'Частота' },
    { key: 'startDate', header: 'Начало' },
    { key: 'endDate', header: 'Окончание' },
    { key: 'status', header: 'Статус', render: (p: Prescription) => {
      const config = statusConfig[p.status];
      return <StatusBadge label={config.label} variant={config.variant} />;
    }},
    { key: 'doctorName', header: 'Врач' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Назначения</h1>
          <p className="text-gray-500 text-sm mt-1">Управление медицинскими назначениями</p>
        </div>
        {hasRole(['DOCTOR']) && (
          <button
            onClick={() => navigate('/prescriptions/new')}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Plus size={18} />
            Новое назначение
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <Filter size={16} className="text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 outline-none focus:border-teal-500"
          >
            <option value="">Все статусы</option>
            <option value="ACTIVE">Активные</option>
            <option value="COMPLETED">Выполненные</option>
            <option value="CANCELLED">Отменённые</option>
          </select>
        </div>
        <DataTable
          columns={columns}
          data={prescriptions}
          keyField="id"
          onRowClick={(p) => navigate(`/prescriptions/${p.id}`)}
          emptyMessage="Назначения не найдены"
        />
      </div>
    </div>
  );
}
