import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, CheckCircle } from 'lucide-react';
import { prescriptionsApi, patientsApi, medicationsApi } from '../../api/endpoints';
import { FormField } from '../../components/FormField';
import { useForm } from '../../hooks/useForm';
import { useAuth } from '../../auth/AuthContext';
import type { Patient, Medication } from '../../types';

const validators = {
  patientId: (v: string) => !v ? 'Выберите пациента' : undefined,
  medicationId: (v: string) => !v ? 'Выберите препарат' : undefined,
  dosage: (v: string) => !v.trim() ? 'Укажите дозировку' : undefined,
  frequency: (v: string) => !v.trim() ? 'Укажите частоту приёма' : undefined,
  startDate: (v: string) => !v ? 'Укажите дату начала' : undefined,
  endDate: (v: string, form: Record<string, string>) => {
    if (!v) return 'Укажите дату окончания';
    if (form.startDate && v < form.startDate) return 'Дата окончания раньше начала';
    return undefined;
  },
  notes: () => undefined,
};

export function PrescriptionFormPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [compatibility, setCompatibility] = useState<{ checked: boolean; compatible: boolean; conflicts: string[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { values, errors, touched, handleChange, handleBlur, validate } = useForm(
    { patientId: '', medicationId: '', dosage: '', frequency: '', startDate: '', endDate: '', notes: '' },
    validators
  );

  useEffect(() => {
    Promise.all([patientsApi.getAll(), medicationsApi.getAll()])
      .then(([pRes, mRes]) => {
        setPatients(pRes.data);
        setMedications(mRes.data);
      })
      .catch(() => {});
  }, []);

  const checkCompatibility = async () => {
    if (!values.patientId || !values.medicationId) return;
    try {
      const { data } = await prescriptionsApi.checkCompatibility(
        Number(values.patientId),
        Number(values.medicationId)
      );
      setCompatibility({ checked: true, ...data });
    } catch {
      setCompatibility(null);
    }
  };

  useEffect(() => {
    if (values.patientId && values.medicationId) {
      setCompatibility(null);
      checkCompatibility();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.patientId, values.medicationId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError('');
    try {
      await prescriptionsApi.create({
        patientId: Number(values.patientId),
        doctorId: user!.id,
        medicationId: Number(values.medicationId),
        dosage: values.dosage,
        frequency: values.frequency,
        startDate: values.startDate,
        endDate: values.endDate,
        status: 'ACTIVE',
        notes: values.notes,
      });
      navigate('/prescriptions');
    } catch {
      setError('Ошибка при создании назначения');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button
        onClick={() => navigate('/prescriptions')}
        className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={16} />
        Назад к списку
      </button>

      <div>
        <h1 className="text-2xl font-bold text-gray-900">Новое назначение</h1>
        <p className="text-gray-500 text-sm mt-1">Создание медицинского назначения</p>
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
          label="Препарат"
          name="medicationId"
          as="select"
          value={values.medicationId}
          error={errors.medicationId}
          touched={touched.medicationId}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        >
          <option value="">Выберите препарат</option>
          {medications.map(m => <option key={m.id} value={m.id}>{m.name} ({m.inn})</option>)}
        </FormField>

        {/* Compatibility Check */}
        {compatibility?.checked && (
          <div className={`rounded-lg px-4 py-3 flex items-start gap-2 ${
            compatibility.compatible
              ? 'bg-emerald-50 border border-emerald-200'
              : 'bg-red-50 border border-red-200'
          }`}>
            {compatibility.compatible ? (
              <>
                <CheckCircle size={18} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-emerald-700">Совместимость подтверждена</p>
              </>
            ) : (
              <>
                <AlertTriangle size={18} className="text-red-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-red-700">Обнаружены конфликты:</p>
                  <ul className="text-sm text-red-600 mt-1 list-disc list-inside">
                    {compatibility.conflicts.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              </>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Дозировка"
            name="dosage"
            value={values.dosage}
            error={errors.dosage}
            touched={touched.dosage}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="500 мг"
            required
          />
          <FormField
            label="Частота приёма"
            name="frequency"
            value={values.frequency}
            error={errors.frequency}
            touched={touched.frequency}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="2 раза в день"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Дата начала"
            name="startDate"
            type="date"
            value={values.startDate}
            error={errors.startDate}
            touched={touched.startDate}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          <FormField
            label="Дата окончания"
            name="endDate"
            type="date"
            value={values.endDate}
            error={errors.endDate}
            touched={touched.endDate}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
        </div>

        <FormField
          label="Примечания"
          name="notes"
          as="textarea"
          value={values.notes}
          error={errors.notes}
          touched={touched.notes}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Дополнительные указания..."
        />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/prescriptions')}
            className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Отмена
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 rounded-lg transition-colors"
          >
            {loading ? 'Сохранение...' : 'Создать назначение'}
          </button>
        </div>
      </form>
    </div>
  );
}
