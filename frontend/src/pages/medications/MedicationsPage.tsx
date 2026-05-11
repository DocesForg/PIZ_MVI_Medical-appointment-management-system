import { useState, useEffect } from 'react';
import { Search, Pill, AlertTriangle } from 'lucide-react';
import { medicationsApi } from '../../api/endpoints';
import type { Medication } from '../../types';

export function MedicationsPage() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Medication | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    medicationsApi.getAll()
      .then(({ data }) => setMedications(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = async (query: string) => {
    setSearch(query);
    if (query.length >= 2) {
      try {
        const { data } = await medicationsApi.search(query);
        setMedications(data);
      } catch { /* ignore */ }
    } else if (query.length === 0) {
      medicationsApi.getAll().then(({ data }) => setMedications(data)).catch(() => {});
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Справочник препаратов</h1>
        <p className="text-gray-500 text-sm mt-1">Поиск по МНН и информация о совместимости</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200">
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по названию или МНН..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-colors"
              />
            </div>
          </div>
          <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
            {medications.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">Препараты не найдены</p>
            ) : (
              medications.map(med => (
                <button
                  key={med.id}
                  onClick={() => setSelected(med)}
                  className={`w-full text-left px-5 py-3 hover:bg-gray-50 transition-colors ${
                    selected?.id === med.id ? 'bg-teal-50 border-l-2 border-teal-600' : ''
                  }`}
                >
                  <p className="text-sm font-medium text-gray-900">{med.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">МНН: {med.inn} | Форма: {med.form}</p>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Detail */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 h-fit sticky top-24">
          {selected ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Pill size={20} className="text-teal-600" />
                <h2 className="font-semibold text-gray-900">{selected.name}</h2>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500">МНН</p>
                  <p className="text-sm text-gray-800">{selected.inn}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Форма выпуска</p>
                  <p className="text-sm text-gray-800">{selected.form}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Противопоказания</p>
                  <p className="text-sm text-gray-800">{selected.contraindications || 'Не указаны'}</p>
                </div>
                {selected.interactions && selected.interactions.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <AlertTriangle size={12} className="text-amber-500" />
                      Взаимодействия
                    </p>
                    <ul className="mt-1 space-y-1">
                      {selected.interactions.map((interaction, i) => (
                        <li key={i} className="text-sm text-amber-700 bg-amber-50 px-2 py-1 rounded">
                          {interaction}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Pill size={32} className="text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Выберите препарат для просмотра</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
