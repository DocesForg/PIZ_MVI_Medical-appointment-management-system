import { useState, useEffect } from 'react';
import { Users, Shield, ClipboardList, Plus, Trash2, Edit2 } from 'lucide-react';
import { adminApi } from '../../api/endpoints';
import { DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import type { StaffMember, AuditLog, Role } from '../../types';

type Tab = 'staff' | 'audit' | 'users';

const roleLabels: Record<Role, string> = {
  DOCTOR: 'Врач',
  PATIENT: 'Пациент',
  LAB_TECH: 'Лаборант',
  ADMIN: 'Администратор',
};

export function AdminPage() {
  const [tab, setTab] = useState<Tab>('staff');
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [allUsers, setAllUsers] = useState<StaffMember[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<StaffMember | null>(null);
  const [formData, setFormData] = useState({ username: '', fullName: '', email: '', role: 'DOCTOR' as Role, specialization: '', password: '', isActive: true });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setLoading(true);
    if (tab === 'staff') {
      adminApi.getStaff().then(({ data }) => setStaff(data)).catch(() => {}).finally(() => setLoading(false));
    } else if (tab === 'users') {
      adminApi.getAllUsers().then(({ data }) => setAllUsers(data)).catch(() => {}).finally(() => setLoading(false));
    } else {
      adminApi.getAuditLogs().then(({ data }) => setAuditLogs(data)).catch(() => {}).finally(() => setLoading(false));
    }
  }, [tab]);

  const handleCreateStaff = async () => {
    if (!formData.username || !formData.fullName || !formData.email || !formData.password) {
      setFormError('Заполните все обязательные поля');
      return;
    }
    try {
      await adminApi.createStaff({ ...formData });
      setShowForm(false);
      setFormData({ username: '', fullName: '', email: '', role: 'DOCTOR', specialization: '', password: '', isActive: true });
      adminApi.getStaff().then(({ data }) => setStaff(data));
    } catch {
      setFormError('Ошибка при создании');
    }
  };

  const handleUpdateUser = async () => {
    if (!editingUser) return;
    if (!formData.username || !formData.fullName || !formData.email) {
      setFormError('Заполните все обязательные поля');
      return;
    }
    try {
      const updateData: Partial<StaffMember> = {
        username: formData.username,
        fullName: formData.fullName,
        email: formData.email,
        role: formData.role,
        specialization: formData.specialization,
        isActive: formData.isActive,
      };
      if (formData.password) {
        updateData.password = formData.password;
      }
      await adminApi.updateStaff(editingUser.id, updateData);
      setShowForm(false);
      setEditingUser(null);
      setFormData({ username: '', fullName: '', email: '', role: 'DOCTOR', specialization: '', password: '', isActive: true });
      if (tab === 'staff') {
        adminApi.getStaff().then(({ data }) => setStaff(data));
      } else {
        adminApi.getAllUsers().then(({ data }) => setAllUsers(data));
      }
    } catch {
      setFormError('Ошибка при обновлении');
    }
  };

  const handleDeleteUser = async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить этого пользователя?')) return;
    try {
      await adminApi.deleteUser(id);
      if (tab === 'staff') {
        adminApi.getStaff().then(({ data }) => setStaff(data));
      } else {
        adminApi.getAllUsers().then(({ data }) => setAllUsers(data));
      }
    } catch {
      setFormError('Ошибка при удалении');
    }
  };

  const openEditForm = (user: StaffMember) => {
    setEditingUser(user);
    setFormData({
      username: user.username,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      specialization: user.specialization || '',
      password: '',
      isActive: user.isActive,
    });
    setShowForm(true);
  };

  const staffColumns = [
    { key: 'username', header: 'Имя пользователя', render: (s: StaffMember) => (
      <span className="font-medium text-gray-900">{s.username}</span>
    )},
    { key: 'fullName', header: 'ФИО', render: (s: StaffMember) => (
      <span className="font-medium text-gray-900">{s.fullName}</span>
    )},
    { key: 'role', header: 'Роль', render: (s: StaffMember) => roleLabels[s.role] },
    { key: 'email', header: 'Email' },
    { key: 'specialization', header: 'Специализация' },
    { key: 'isActive', header: 'Статус', render: (s: StaffMember) => (
      <StatusBadge
        label={s.isActive ? 'Активен' : 'Неактивен'}
        variant={s.isActive ? 'success' : 'neutral'}
      />
    )},
    { key: 'actions', header: 'Действия', render: (s: StaffMember) => (
      <div className="flex gap-2">
        <button
          onClick={() => openEditForm(s)}
          className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
          title="Редактировать"
        >
          <Edit2 size={16} />
        </button>
        <button
          onClick={() => handleDeleteUser(s.id)}
          className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
          title="Удалить"
        >
          <Trash2 size={16} />
        </button>
      </div>
    )},
  ];

  const usersColumns = [
    { key: 'username', header: 'Имя пользователя', render: (u: StaffMember) => (
      <span className="font-medium text-gray-900">{u.username}</span>
    )},
    { key: 'fullName', header: 'ФИО', render: (u: StaffMember) => (
      <span className="font-medium text-gray-900">{u.fullName}</span>
    )},
    { key: 'role', header: 'Роль', render: (u: StaffMember) => roleLabels[u.role] },
    { key: 'email', header: 'Email' },
    { key: 'password', header: 'Пароль', render: (u: StaffMember) => (
      <span className="font-mono text-sm text-gray-400">••••••••</span>
    )},
    { key: 'isActive', header: 'Статус', render: (u: StaffMember) => (
      <StatusBadge
        label={u.isActive ? 'Активен' : 'Неактивен'}
        variant={u.isActive ? 'success' : 'neutral'}
      />
    )},
    { key: 'actions', header: 'Действия', render: (u: StaffMember) => (
      <div className="flex gap-2">
        <button
          onClick={() => openEditForm(u)}
          className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
          title="Редактировать"
        >
          <Edit2 size={16} />
        </button>
        <button
          onClick={() => handleDeleteUser(u.id)}
          className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
          title="Удалить"
        >
          <Trash2 size={16} />
        </button>
      </div>
    )},
  ];

  const auditColumns = [
    { key: 'timestamp', header: 'Дата' },
    { key: 'username', header: 'Пользователь', render: (l: AuditLog) => (
      <span className="font-medium text-gray-900">{l.username}</span>
    )},
    { key: 'action', header: 'Действие' },
    { key: 'entity', header: 'Объект' },
    { key: 'details', header: 'Детали', className: 'max-w-xs truncate' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Администрирование</h1>
        <p className="text-gray-500 text-sm mt-1">Управление персоналом и аудит</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setTab('staff')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            tab === 'staff' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Users size={16} />
          Персонал
        </button>
        <button
          onClick={() => setTab('users')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            tab === 'users' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <ClipboardList size={16} />
          Все пользователи
        </button>
        <button
          onClick={() => setTab('audit')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            tab === 'audit' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Shield size={16} />
          Аудит
        </button>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl border border-gray-200">
        {(tab === 'staff' || tab === 'users') && (
          <div className="p-4 border-b border-gray-100 flex justify-between items-center">
            <p className="text-sm text-gray-600">
              <ClipboardList size={14} className="inline mr-1" />
              Всего: {tab === 'staff' ? staff.length : allUsers.length}
            </p>
            {tab === 'staff' && (
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors"
              >
                <Plus size={16} />
                Добавить
              </button>
            )}
          </div>
        )}

        {showForm && (tab === 'staff' || tab === 'users') && (
          <div className="p-5 border-b border-gray-100 bg-gray-50 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                placeholder="Имя пользователя *"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
              <input
                placeholder="ФИО *"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
              <input
                placeholder="Email *"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value as Role })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              >
                <option value="DOCTOR">Врач</option>
                <option value="LAB_TECH">Лаборант</option>
                <option value="ADMIN">Администратор</option>
                <option value="PATIENT">Пациент</option>
              </select>
              <input
                placeholder="Специализация"
                value={formData.specialization}
                onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
              <input
                placeholder={editingUser ? 'Новый пароль (оставьте пустым, если не меняете)' : 'Пароль *'}
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-teal-500"
              />
              {editingUser && (
                <label className="flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                  />
                  Активен
                </label>
              )}
            </div>
            {formError && <p className="text-xs text-red-600">{formError}</p>}
            <div className="flex gap-2">
              <button
                onClick={editingUser ? handleUpdateUser : handleCreateStaff}
                className="px-4 py-1.5 text-xs font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors"
              >
                {editingUser ? 'Сохранить' : 'Создать'}
              </button>
              <button
                onClick={() => { setShowForm(false); setEditingUser(null); setFormError(''); setFormData({ username: '', fullName: '', email: '', role: 'DOCTOR', specialization: '', password: '', isActive: true }); }}
                className="px-4 py-1.5 text-xs font-medium text-gray-600 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors"
              >
                Отмена
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-6 h-6 border-4 border-teal-600 border-t-transparent rounded-full" />
          </div>
        ) : tab === 'staff' ? (
          <DataTable columns={staffColumns} data={staff} keyField="id" emptyMessage="Персонал не найден" />
        ) : tab === 'users' ? (
          <DataTable columns={usersColumns} data={allUsers} keyField="id" emptyMessage="Пользователи не найдены" />
        ) : (
          <DataTable columns={auditColumns} data={auditLogs} keyField="id" emptyMessage="Записи аудита отсутствуют" />
        )}
      </div>
    </div>
  );
}
