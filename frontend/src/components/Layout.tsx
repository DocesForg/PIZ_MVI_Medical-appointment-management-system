import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import {
  LayoutDashboard, Users, ClipboardList, FlaskConical, Pill,
  Settings, LogOut, Bell, Menu, X, ChevronDown
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { notificationsApi } from '../api/endpoints';
import type { Role, Notification } from '../types';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  roles: Role[];
}

const navItems: NavItem[] = [
  { path: '/dashboard', label: 'Панель управления', icon: <LayoutDashboard size={20} />, roles: ['DOCTOR', 'LAB_TECH', 'ADMIN'] },
  { path: '/my-prescriptions', label: 'Мои назначения', icon: <ClipboardList size={20} />, roles: ['PATIENT'] },
  { path: '/patients', label: 'Пациенты', icon: <Users size={20} />, roles: ['DOCTOR', 'ADMIN'] },
  { path: '/prescriptions', label: 'Назначения', icon: <ClipboardList size={20} />, roles: ['DOCTOR', 'ADMIN'] },
  { path: '/laboratory', label: 'Лаборатория', icon: <FlaskConical size={20} />, roles: ['DOCTOR', 'LAB_TECH', 'ADMIN'] },
  { path: '/medications', label: 'Препараты', icon: <Pill size={20} />, roles: ['DOCTOR', 'ADMIN'] },
  { path: '/admin', label: 'Администрирование', icon: <Settings size={20} />, roles: ['ADMIN'] },
];

export function Layout() {
  const { user, logout, hasRole } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const notifRef = useRef<HTMLDivElement>(null);

  const filteredNav = navItems.filter(item => hasRole(item.roles));

  useEffect(() => {
    notificationsApi.getAll()
      .then(({ data }) => setNotifications(data))
      .catch(() => {});
    const interval = setInterval(() => {
      notificationsApi.getAll()
        .then(({ data }) => setNotifications(data))
        .catch(() => {});
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = async (id: number) => {
    await notificationsApi.markRead(id).catch(() => {});
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = async () => {
    await notificationsApi.markAllRead().catch(() => {});
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const roleLabels: Record<Role, string> = {
    DOCTOR: 'Врач',
    PATIENT: 'Пациент',
    LAB_TECH: 'Лаборант',
    ADMIN: 'Администратор',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-gray-900/50" onClick={() => setSidebarOpen(false)} />
          <aside className="fixed inset-y-0 left-0 w-72 bg-white shadow-xl z-50 flex flex-col">
            <SidebarContent
              items={filteredNav}
              currentPath={location.pathname}
              homeLink={user?.role === 'PATIENT' ? '/my-prescriptions' : '/dashboard'}
              onClose={() => setSidebarOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 lg:flex lg:flex-col bg-white border-r border-gray-200">
        <SidebarContent items={filteredNav} currentPath={location.pathname} homeLink={user?.role === 'PATIENT' ? '/my-prescriptions' : '/dashboard'} />
      </aside>

      {/* Main content */}
      <div className="lg:ml-72 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-4 ml-auto">
            <div className="relative" ref={notifRef}>
              <button
                className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                onClick={() => setNotifOpen(!notifOpen)}
              >
                <Bell size={20} className="text-gray-600" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900">Уведомления</p>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-xs text-teal-600 hover:text-teal-700 font-medium"
                      >
                        Прочитать все
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                    {notifications.length === 0 ? (
                      <p className="text-sm text-gray-500 text-center py-8">Нет уведомлений</p>
                    ) : (
                      notifications.slice(0, 10).map(n => (
                        <div
                          key={n.id}
                          onClick={() => !n.read && markAsRead(n.id)}
                          className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer ${!n.read ? 'bg-teal-50/50' : ''}`}
                        >
                          <div className="flex items-start gap-2">
                            {!n.read && <span className="w-2 h-2 mt-1.5 bg-teal-500 rounded-full flex-shrink-0" />}
                            <div className={!n.read ? '' : 'pl-4'}>
                              <p className="text-sm text-gray-800">{n.message}</p>
                              <p className="text-xs text-gray-400 mt-1">{n.createdAt}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <div className="px-4 py-3 border-t border-gray-100 bg-gray-50">
                      <button
                        onClick={markAllRead}
                        className="w-full py-2 text-xs font-medium text-teal-600 hover:text-teal-700 hover:bg-teal-50 rounded-lg transition-colors"
                      >
                        Отметить все как прочитанные
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm font-medium">
                  {user?.fullName?.charAt(0) || 'U'}
                </div>
                <span className="hidden sm:block text-sm font-medium text-gray-700">{user?.fullName}</span>
                <ChevronDown size={16} className="text-gray-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900">{user?.fullName}</p>
                    <p className="text-xs text-gray-500">{user ? roleLabels[user.role] : ''}</p>
                  </div>
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={16} />
                    Выйти
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarContent({
  items,
  currentPath,
  homeLink,
  onClose,
}: {
  items: NavItem[];
  currentPath: string;
  homeLink: string;
  onClose?: () => void;
}) {
  return (
    <>
      <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100">
        <Link to={homeLink} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center">
            <ClipboardList size={18} className="text-white" />
          </div>
          <span className="font-semibold text-gray-900 text-lg">МедНазначения</span>
        </Link>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 lg:hidden">
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {items.map(item => {
          const isActive = currentPath.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-teal-50 text-teal-700 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className={isActive ? 'text-teal-600' : 'text-gray-400'}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center">PCMEF Architecture v1.0</p>
      </div>
    </>
  );
}
