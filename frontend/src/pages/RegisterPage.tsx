import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ClipboardList, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { useForm } from '../hooks/useForm';

const validators = {
  fullName: (v: string) => !v.trim() ? 'Введите ФИО' : undefined,
  username: (v: string) => !v.trim() ? 'Введите имя пользователя' : v.length < 3 ? 'Минимум 3 символа' : undefined,
  email: (v: string) => !v.trim() ? 'Введите email' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Некорректный email' : undefined,
  phone: (v: string) => !v.trim() ? 'Введите номер телефона' : undefined,
  policyNumber: (v: string) => !v.trim() ? 'Введите номер полиса' : undefined,
  birthDate: (v: string) => !v ? 'Введите дату рождения' : undefined,
  password: (v: string) => !v ? 'Введите пароль' : v.length < 4 ? 'Минимум 4 символа' : undefined,
  confirmPassword: (v: string, form: Record<string, string>) => v !== form.password ? 'Пароли не совпадают' : undefined,
};

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const { values, errors, touched, handleChange, handleBlur, validate } = useForm(
    { fullName: '', username: '', email: '', phone: '', policyNumber: '', birthDate: '', password: '', confirmPassword: '' },
    validators
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await register({
        username: values.username,
        password: values.password,
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        policyNumber: values.policyNumber,
        birthDate: values.birthDate,
      });
      navigate('/my-prescriptions');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setServerError(msg || 'Ошибка регистрации. Попробуйте другое имя пользователя.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
      touched[field] && errors[field] ? 'border-red-300' : 'border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100'
    }`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-600 shadow-lg shadow-teal-200 mb-4">
            <ClipboardList size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Регистрация</h1>
          <p className="text-gray-500 mt-1 text-sm">Создание учётной записи пациента</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8 space-y-4">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1.5">ФИО</label>
            <input
              id="fullName"
              name="fullName"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Иванов Иван Иванович"
              className={inputClass('fullName')}
            />
            {touched.fullName && errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">Телефон</label>
              <input
                id="phone"
                name="phone"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="+7 (900) 123-45-67"
                className={inputClass('phone')}
              />
              {touched.phone && errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
            </div>
            <div>
              <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700 mb-1.5">Дата рождения</label>
              <input
                id="birthDate"
                name="birthDate"
                type="date"
                value={values.birthDate}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputClass('birthDate')}
              />
              {touched.birthDate && errors.birthDate && <p className="text-xs text-red-600 mt-1">{errors.birthDate}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="policyNumber" className="block text-sm font-medium text-gray-700 mb-1.5">Номер полиса ОМС</label>
            <input
              id="policyNumber"
              name="policyNumber"
              value={values.policyNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="1234567890123456"
              className={inputClass('policyNumber')}
            />
            {touched.policyNumber && errors.policyNumber && <p className="text-xs text-red-600 mt-1">{errors.policyNumber}</p>}
          </div>

          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1.5">Имя пользователя</label>
            <input
              id="username"
              name="username"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="ivanov"
              className={inputClass('username')}
            />
            {touched.username && errors.username && <p className="text-xs text-red-600 mt-1">{errors.username}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="ivanov@mail.ru"
              className={inputClass('email')}
            />
            {touched.email && errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">Пароль</label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Минимум 4 символа"
                className={`${inputClass('password')} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {touched.password && errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1.5">Подтверждение пароля</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Повторите пароль"
              className={inputClass('confirmPassword')}
            />
            {touched.confirmPassword && errors.confirmPassword && <p className="text-xs text-red-600 mt-1">{errors.confirmPassword}</p>}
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
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>

          <p className="text-center text-sm text-gray-600">
            Уже есть аккаунт?{' '}
            <Link to="/login" className="text-teal-600 hover:text-teal-700 font-medium">
              Войти
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
