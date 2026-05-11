import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plus, Filter } from 'lucide-react';
import { labApi } from '../../api/endpoints';
import { DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../auth/AuthContext';
import type { LabOrder, LabOrderStatus } from '../../types';

const statusConfig: Record<LabOrderStatus, { label: string; variant: 'success' | 'warning' | 'error' | 'info' }> = {
  PENDING: { label: 'Ожидание', variant: 'info' },
  IN_PROGRESS: { label: 'В работе', variant: 'warning' },
  COMPLETED: { label: 'Выполнено', variant: 'success' },
  CRITICAL: { label: 'Критическое', variant: 'error' },
};

export function LaboratoryPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { hasRole } = useAuth();
  const [orders, setOrders] = useState<LabOrder[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const patientId = searchParams.get('patientId');

  useEffect(() => {
    const params: { patientId?: number; status?: string } = {};
    if (patientId) params.patientId = Number(patientId);
    if (statusFilter) params.status = statusFilter;

    labApi.getOrders(params)
      .then(({ data }) => setOrders(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [patientId, statusFilter]);

  const columns = [
    { key: 'patientName', header: 'Пациент', render: (o: LabOrder) => (
      <span className="font-medium text-gray-900">{o.patientName}</span>
    )},
    { key: 'testType', header: 'Тип анализа' },
    { key: 'doctorName', header: 'Направил' },
    { key: 'assignedLabTechName', header: 'Принял', render: (o: LabOrder) => (
      <span className="text-gray-600">{o.assignedLabTechName || '—'}</span>
    )},
    { key: 'createdAt', header: 'Создано' },
    { key: 'status', header: 'Статус', render: (o: LabOrder) => {
      const config = statusConfig[o.status];
      return <StatusBadge label={config.label} variant={config.variant} />;
    }},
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
          <h1 className="text-2xl font-bold text-gray-900">Лаборатория</h1>
          <p className="text-gray-500 text-sm mt-1">Направления и результаты анализов</p>
        </div>
        {hasRole(['DOCTOR']) && (
          <button
            onClick={() => navigate('/laboratory/new')}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Plus size={18} />
            Направление на анализ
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
            <option value="PENDING">Ожидание</option>
            <option value="IN_PROGRESS">В работе</option>
            <option value="COMPLETED">Выполненные</option>
            <option value="CRITICAL">Критические</option>
          </select>
        </div>
        <DataTable
          columns={columns}
          data={orders}
          keyField="id"
          onRowClick={(o) => navigate(`/laboratory/${o.id}`)}
          emptyMessage="Направления не найдены"
        />
      </div>
    </div>
  );
}
