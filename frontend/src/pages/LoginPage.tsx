import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ClipboardList, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { useForm } from '../hooks/useForm';

const validators = {
  username: (v: string) => !v.trim() ? 'Введите имя пользователя' : undefined,
  password: (v: string) => !v ? 'Введите пароль' : v.length < 4 ? 'Минимум 4 символа' : undefined,
};

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const { values, errors, touched, handleChange, handleBlur, validate } = useForm(
    { username: '', password: '' },
    validators
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login(values.username, values.password);
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setServerError(msg || 'Ошибка авторизации. Проверьте данные.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-600 shadow-lg shadow-teal-200 mb-4">
            <ClipboardList size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">МедНазначения</h1>
          <p className="text-gray-500 mt-1 text-sm">Система управления медицинскими назначениями</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8 space-y-5">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1.5">
              Имя пользователя
            </label>
            <input
              id="username"
              name="username"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Введите логин"
              className={`w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                touched.username && errors.username
                  ? 'border-red-300 focus:border-red-500'
                  : 'border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100'
              }`}
            />
            {touched.username && errors.username && (
              <p className="text-xs text-red-600 mt-1">{errors.username}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
              Пароль
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Введите пароль"
                className={`w-full px-4 py-2.5 pr-10 rounded-lg border text-sm outline-none transition-colors ${
                  touched.password && errors.password
                    ? 'border-red-300 focus:border-red-500'
                    : 'border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {touched.password && errors.password && (
              <p className="text-xs text-red-600 mt-1">{errors.password}</p>
            )}
          </div>

          {serverError && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
              {serverError}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-medium rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
          >
            {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {loading ? 'Вход...' : 'Войти в систему'}
          </button>

          <p className="text-center text-sm text-gray-600">
            Нет аккаунта?{' '}
            <Link to="/register" className="text-teal-600 hover:text-teal-700 font-medium">
              Зарегистрироваться
            </Link>
          </p>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Архитектура PCMEF  --  Spring Boot + React
        </p>
      </div>
    </div>
  );
}
