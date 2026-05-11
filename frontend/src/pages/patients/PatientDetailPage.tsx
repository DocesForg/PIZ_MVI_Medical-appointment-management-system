import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, User, Phone, Mail, MapPin, FileText, Edit2 } from 'lucide-react';
import { patientsApi } from '../../api/endpoints';
import { useAuth } from '../../auth/AuthContext';
import type { Patient, MedicalRecord } from '../../types';

export function PatientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hasRole } = useAuth();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingRecord, setEditingRecord] = useState<MedicalRecord | null>(null);
  const [editForm, setEditForm] = useState({ diagnosis: '', notes: '' });
  const [submitting, setSubmitting] = useState(false);
  
  useEffect(() => {
    if (!id) return;
    Promise.all([
      patientsApi.getById(Number(id)),
      patientsApi.getMedicalRecords(Number(id)),
    ]).then(([patientRes, recordsRes]) => {
      setPatient(patientRes.data);
      setRecords(recordsRes.data);
    }).catch(() => navigate('/patients'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleEditRecord = async () => {
    if (!editingRecord || !editForm.diagnosis) return;
    setSubmitting(true);
    try {
      await patientsApi.updateMedicalRecord(editingRecord.id, editForm);
      const { data } = await patientsApi.getMedicalRecords(Number(id));
      setRecords(data);
      setEditingRecord(null);
      setEditForm({ diagnosis: '', notes: '' });
    } catch { /* ignore */ }
    finally { setSubmitting(false); }
  };

  if (loading || !patient) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/patients')}
        className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={16} />
        Назад к списку
      </button>

      {/* Patient Info Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
            <User size={24} className="text-teal-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-gray-900">{patient.fullName}</h1>
            <p className="text-sm text-gray-500 mt-0.5">Полис: {patient.policyNumber}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone size={15} className="text-gray-400" />
                {patient.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail size={15} className="text-gray-400" />
                {patient.email || 'Не указан'}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin size={15} className="text-gray-400" />
                {patient.address || 'Не указан'}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FileText size={15} className="text-gray-400" />
                Дата рождения: {patient.birthDate}
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
          <Link
            to={`/prescriptions?patientId=${patient.id}`}
            className="px-4 py-2 text-sm font-medium text-teal-600 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors"
          >
            Назначения
          </Link>
          <Link
            to={`/laboratory?patientId=${patient.id}`}
            className="px-4 py-2 text-sm font-medium text-sky-600 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors"
          >
            Анализы
          </Link>
        </div>
      </div>

      {/* Medical Records */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Медицинская карта</h2>
          {hasRole(['DOCTOR']) && (
            <button
              onClick={() => setEditingRecord({ id: 0, patientId: patient.id, date: new Date().toISOString().split('T')[0], diagnosis: '', notes: '', doctorName: '' })}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-teal-600 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors"
            >
              <Edit2 size={14} />
              Добавить запись
            </button>
          )}
        </div>
        
        {editingRecord !== null && (
          <div className="p-6 border-b border-gray-100 bg-gray-50 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                placeholder="Диагноз"
                value={editForm.diagnosis}
                onChange={(e) => setEditForm({ ...editForm, diagnosis: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
              <input
                placeholder="Заметки"
                value={editForm.notes}
                onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={editingRecord.id === 0 ? async () => {
                  try {
                    setSubmitting(true);
                    await patientsApi.createMedicalRecord(patient.id, editForm);
                    const { data } = await patientsApi.getMedicalRecords(Number(id));
                    setRecords(data);
                    setEditingRecord(null);
                    setEditForm({ diagnosis: '', notes: '' });
                  } catch { /* ignore */ }
                  finally { setSubmitting(false); }
                } : handleEditRecord}
                disabled={submitting || !editForm.diagnosis}
                className="px-4 py-1.5 text-xs font-medium text-white bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 rounded-lg transition-colors"
              >
                {submitting ? 'Сохранение...' : (editingRecord.id === 0 ? 'Создать' : 'Сохранить')}
              </button>
              <button
                onClick={() => {
                  setEditingRecord(null);
                  setEditForm({ diagnosis: '', notes: '' });
                }}
                className="px-4 py-1.5 text-xs font-medium text-gray-600 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors"
              >
                Отмена
              </button>
            </div>
          </div>
        )}
        
        <div className="divide-y divide-gray-100">
          {records.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-8">Записи отсутствуют</p>
          ) : (
            records.map(record => (
              <div key={record.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-900">{record.diagnosis}</p>
                    {hasRole(['DOCTOR']) && (
                      <button
                        onClick={() => {
                          setEditingRecord(record);
                          setEditForm({ diagnosis: record.diagnosis, notes: record.notes });
                        }}
                        className="p-1 text-gray-400 hover:text-teal-600 transition-colors"
                        title="Редактировать"
                      >
                        <Edit2 size={14} />
                      </button>
                    )}
                  </div>
                  <span className="text-xs text-gray-500">{record.date}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{record.notes}</p>
                <p className="text-xs text-gray-400 mt-1">Врач: {record.doctorName}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
