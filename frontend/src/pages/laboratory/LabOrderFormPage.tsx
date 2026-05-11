import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { labApi, patientsApi } from '../../api/endpoints';
import { FormField } from '../../components/FormField';
import { useForm } from '../../hooks/useForm';
import type { Patient } from '../../types';

const testTypes = [
  'Общий анализ крови',
  'Биохимический анализ крови',
  'Общий анализ мочи',
  'Коагулограмма',
  'Гормоны щитовидной железы',
  'Глюкоза крови',
  'Липидный профиль',
  'Иммунограмма',
];

const validators = {
  patientId: (v: string) => !v ? 'Выберите пациента' : undefined,
  testType: (v: string) => !v ? 'Выберите тип анализа' : undefined,
  notes: () => undefined,
};

export function LabOrderFormPage() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { values, errors, touched, handleChange, handleBlur, validate } = useForm(
    { patientId: '', testType: '', notes: '' },
    validators
  );

  useEffect(() => {
    patientsApi.getAll().then(({ data }) => setPatients(data)).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError('');
    try {
      await labApi.createOrder({
        patientId: Number(values.patientId),
        testType: values.testType,
        notes: values.notes || undefined,
      });
      navigate('/laboratory');
    } catch {
      setError('Ошибка при создании направления');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button
        onClick={() => navigate('/laboratory')}
        className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={16} />
        Назад к списку
      </button>

      <div>
        <h1 className="text-2xl font-bold text-gray-900">Направление на анализ</h1>
        <p className="text-gray-500 text-sm mt-1">Создание нового направления</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <FormField
          label="Пациент"
          name="patientId"
          as="select"
          value={values.patientId}
          error={errors.patientId}
          touched={touched.patientId}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        >
          <option value="">Выберите пациента</option>
          {patients.map(p => <option key={p.id} value={p.id}>{p.fullName}</option>)}
        </FormField>

        <FormField
          label="Тип анализа"
          name="testType"
          as="select"
          value={values.testType}
          error={errors.testType}
          touched={touched.testType}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        >
          <option value="">Выберите тип</option>
          {testTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </FormField>

        <FormField
          label="Примечания"
          name="notes"
          as="textarea"
          value={values.notes}
          error={errors.notes}
          touched={touched.notes}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Дополнительные указания для лаборатории..."
        />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/laboratory')}
            className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Отмена
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 rounded-lg transition-colors"
          >
            {loading ? 'Сохранение...' : 'Создать направление'}
          </button>
        </div>
      </form>
    </div>
  );
}
