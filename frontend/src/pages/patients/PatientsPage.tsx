import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { patientsApi } from '../../api/endpoints';
import { DataTable } from '../../components/DataTable';
import type { Patient } from '../../types';

export function PatientsPage() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    patientsApi.getAll()
      .then(({ data }) => setPatients(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = patients.filter(p =>
    p.fullName.toLowerCase().includes(search.toLowerCase()) ||
    p.policyNumber.includes(search)
  );

  const columns = [
    { key: 'fullName', header: 'ФИО', render: (p: Patient) => (
      <span className="font-medium text-gray-900">{p.fullName}</span>
    )},
    { key: 'birthDate', header: 'Дата рождения' },
    { key: 'policyNumber', header: 'Полис' },
    { key: 'phone', header: 'Телефон' },
    { key: 'doctorName', header: 'Лечащий врач' },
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
          <h1 className="text-2xl font-bold text-gray-900">Пациенты</h1>
          <p className="text-gray-500 text-sm mt-1">Реестр пациентов и медицинские карты</p>
        </div>
        <button
          onClick={() => navigate('/patients/new')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus size={18} />
          Добавить пациента
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-100">
          <div className="relative max-w-sm">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск по ФИО или полису..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-colors"
            />
          </div>
        </div>
        <DataTable
          columns={columns}
          data={filtered}
          keyField="id"
          onRowClick={(p) => navigate(`/patients/${p.id}`)}
          emptyMessage="Пациенты не найдены"
        />
      </div>
    </div>
  );
}
