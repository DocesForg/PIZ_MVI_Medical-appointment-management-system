import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, ClipboardList, FlaskConical, Activity, TrendingUp, Clock } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { adminApi, prescriptionsApi, labApi } from '../../api/endpoints';
import type { Prescription, LabOrder } from '../../types';

interface Stats {
  totalPatients: number;
  activePrescriptions: number;
  pendingLabs: number;
  staffCount: number;
}

export function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>({ totalPatients: 0, activePrescriptions: 0, pendingLabs: 0, staffCount: 0 });
  const [recentPrescriptions, setRecentPrescriptions] = useState<Prescription[]>([]);
  const [recentLabs, setRecentLabs] = useState<LabOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      adminApi.getStats(),
      prescriptionsApi.getAll({ status: 'ACTIVE' }),
      labApi.getOrders({ status: 'PENDING' }),
    ]).then(([statsRes, prescRes, labsRes]) => {
      if (statsRes.status === 'fulfilled') setStats(statsRes.value.data);
      if (prescRes.status === 'fulfilled') setRecentPrescriptions(prescRes.value.data.slice(0, 5));
      if (labsRes.status === 'fulfilled') setRecentLabs(labsRes.value.data.slice(0, 5));
      setLoading(false);
    });
  }, []);

  const statCards = [
    { label: 'Пациенты', value: stats.totalPatients, icon: <Users size={22} />, color: 'bg-sky-50 text-sky-600', link: '/patients' },
    { label: 'Активные назначения', value: stats.activePrescriptions, icon: <ClipboardList size={22} />, color: 'bg-teal-50 text-teal-600', link: '/prescriptions' },
    { label: 'Ожидают анализы', value: stats.pendingLabs, icon: <FlaskConical size={22} />, color: 'bg-amber-50 text-amber-600', link: '/laboratory' },
    { label: 'Персонал', value: stats.staffCount, icon: <Activity size={22} />, color: 'bg-emerald-50 text-emerald-600', link: '/admin' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Добро пожаловать, {user?.fullName}
        </h1>
        <p className="text-gray-500 mt-1">Обзор системы медицинских назначений</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(card => (
          <Link
            key={card.label}
            to={card.link}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
              </div>
              <div className={`w-11 h-11 rounded-xl ${card.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                {card.icon}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Prescriptions */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <TrendingUp size={18} className="text-teal-600" />
              Последние назначения
            </h2>
            <Link to="/prescriptions" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
              Все
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentPrescriptions.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">Нет активных назначений</p>
            ) : (
              recentPrescriptions.map(p => (
                <div key={p.id} className="px-5 py-3 hover:bg-gray-50 transition-colors">
                  <p className="text-sm font-medium text-gray-800">{p.patientName}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{p.medicationName} -- {p.dosage}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pending Labs */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <Clock size={18} className="text-amber-600" />
              Ожидающие анализы
            </h2>
            <Link to="/laboratory" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
              Все
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentLabs.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">Нет ожидающих анализов</p>
            ) : (
              recentLabs.map(lab => (
                <div key={lab.id} className="px-5 py-3 hover:bg-gray-50 transition-colors">
                  <p className="text-sm font-medium text-gray-800">{lab.patientName}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{lab.testType}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
