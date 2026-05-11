import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FlaskConical, AlertTriangle, Plus } from 'lucide-react';
import { labApi } from '../../api/endpoints';
import { StatusBadge } from '../../components/StatusBadge';
import { useAuth } from '../../auth/AuthContext';
import type { LabOrder, LabOrderStatus } from '../../types';

const statusConfig: Record<LabOrderStatus, { label: string; variant: 'success' | 'warning' | 'error' | 'info' }> = {
  PENDING: { label: 'Ожидание', variant: 'info' },
  IN_PROGRESS: { label: 'В работе', variant: 'warning' },
  COMPLETED: { label: 'Выполнено', variant: 'success' },
  CRITICAL: { label: 'Критическое', variant: 'error' },
};

export function LabOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hasRole, user } = useAuth();
  const [order, setOrder] = useState<LabOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [showResultForm, setShowResultForm] = useState(false);
  const [resultForm, setResultForm] = useState({ parameter: '', value: '', unit: '', referenceRange: '', isCritical: false, notes: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;
    labApi.getOrderById(Number(id))
      .then(({ data }) => setOrder(data))
      .catch(() => navigate('/laboratory'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleTakeInWork = async () => {
    if (!order) return;
    try {
      const { data } = await labApi.assignToLabTech(order.id);
      setOrder(data);
    } catch { /* ignore */ }
  };

  const canUploadResults = hasRole(['LAB_TECH']) && order?.status !== 'COMPLETED' && 
    (!order?.assignedLabTechName || order.assignedLabTechName === user?.fullName);

  const handleUploadResult = async () => {
    if (!order || !resultForm.parameter || !resultForm.value) return;
    setSubmitting(true);
    try {
      await labApi.uploadResults(order.id, [{
        parameter: resultForm.parameter,
        value: resultForm.value,
        unit: resultForm.unit,
        referenceRange: resultForm.referenceRange,
        isCritical: resultForm.isCritical,
        notes: resultForm.notes,
      }]);
      const { data } = await labApi.getOrderById(order.id);
      setOrder(data);
      setShowResultForm(false);
      setResultForm({ parameter: '', value: '', unit: '', referenceRange: '', isCritical: false, notes: '' });
    } catch { /* ignore */ }
    finally { setSubmitting(false); }
  };

  const handleStatusChange = async (status: string) => {
    if (!order) return;
    try {
      const { data } = await labApi.updateStatus(order.id, status);
      setOrder(data);
    } catch { /* ignore */ }
  };

  if (loading || !order) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  const config = statusConfig[order.status];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <button
        onClick={() => navigate('/laboratory')}
        className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={16} />
        Назад к списку
      </button>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <FlaskConical size={22} className="text-teal-600" />
              {order.testType}
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <StatusBadge label={config.label} variant={config.variant} />
              <span className="text-sm text-gray-500">ID: {order.id}</span>
            </div>
          </div>

          {hasRole(['LAB_TECH']) && order.status === 'PENDING' && (
            <button
              onClick={handleTakeInWork}
              className="px-3 py-1.5 text-xs font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg border border-amber-200 transition-colors"
            >
              Взять в работу
            </button>
          )}
          {hasRole(['LAB_TECH']) && order.status !== 'COMPLETED' && canUploadResults && (
            <button
              onClick={() => handleStatusChange('COMPLETED')}
              className="px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors"
            >
              Завершить
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500">Пациент</p>
            <p className="text-sm font-medium text-gray-900">{order.patientName}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Направил</p>
            <p className="text-sm font-medium text-gray-900">{order.doctorName}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Принял</p>
            <p className="text-sm font-medium text-gray-900">{order.assignedLabTechName || '—'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Дата создания</p>
            <p className="text-sm font-medium text-gray-900">{order.createdAt}</p>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Результаты</h2>
          {canUploadResults && (
            <button
              onClick={() => setShowResultForm(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-teal-600 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors"
            >
              <Plus size={14} />
              Добавить
            </button>
          )}
        </div>

        {showResultForm && (
          <div className="p-6 border-b border-gray-100 bg-gray-50 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <input
                placeholder="Параметр"
                value={resultForm.parameter}
                onChange={(e) => setResultForm({ ...resultForm, parameter: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
              <input
                placeholder="Значение"
                value={resultForm.value}
                onChange={(e) => setResultForm({ ...resultForm, value: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
              <input
                placeholder="Ед. изм."
                value={resultForm.unit}
                onChange={(e) => setResultForm({ ...resultForm, unit: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
              <input
                placeholder="Норма"
                value={resultForm.referenceRange}
                onChange={(e) => setResultForm({ ...resultForm, referenceRange: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={resultForm.isCritical}
                  onChange={(e) => setResultForm({ ...resultForm, isCritical: e.target.checked })}
                  className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                />
                Критическое отклонение
              </label>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleUploadResult}
                disabled={submitting || !resultForm.parameter || !resultForm.value}
                className="px-4 py-1.5 text-xs font-medium text-white bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 rounded-lg transition-colors"
              >
                {submitting ? 'Сохранение...' : 'Сохранить'}
              </button>
              <button
                onClick={() => setShowResultForm(false)}
                className="px-4 py-1.5 text-xs font-medium text-gray-600 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors"
              >
                Отмена
              </button>
            </div>
          </div>
        )}

        <div className="divide-y divide-gray-100">
          {!order.results || order.results.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-8">Результаты ещё не загружены</p>
          ) : (
            order.results.map(result => (
              <div key={result.id} className="px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {result.isCritical && <AlertTriangle size={16} className="text-red-500" />}
                  <div>
                    <p className="text-sm font-medium text-gray-900">{result.parameter}</p>
                    <p className="text-xs text-gray-500">Норма: {result.referenceRange}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${result.isCritical ? 'text-red-600' : 'text-gray-900'}`}>
                    {result.value} {result.unit}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
