import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { patientsApi } from '../../api/endpoints';
import { FormField } from '../../components/FormField';
import { useForm } from '../../hooks/useForm';

const validators = {
  fullName: (v: string) => !v.trim() ? 'Введите ФИО' : undefined,
  birthDate: (v: string) => !v ? 'Укажите дату рождения' : undefined,
  policyNumber: (v: string) => !v.trim() ? 'Введите номер полиса' : v.length < 6 ? 'Минимум 6 символов' : undefined,
  phone: (v: string) => !v.trim() ? 'Введите телефон' : !/^\+?\d{10,}$/.test(v.replace(/[\s\-()]/g, '')) ? 'Некорректный формат' : undefined,
  email: (v: string) => v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Некорректный email' : undefined,
  address: () => undefined,
};

export function PatientFormPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { values, errors, touched, handleChange, handleBlur, validate } = useForm(
    { fullName: '', birthDate: '', policyNumber: '', phone: '', email: '', address: '' },
    validators
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError('');
    try {
      await patientsApi.create({
        fullName: values.fullName,
        birthDate: values.birthDate,
        policyNumber: values.policyNumber,
        phone: values.phone,
        email: values.email,
        address: values.address,
        doctorId: 0,
      });
      navigate('/patients');
    } catch {
      setError('Ошибка при создании карты пациента');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button
        onClick={() => navigate('/patients')}
        className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={16} />
        Назад к списку
      </button>

      <div>
        <h1 className="text-2xl font-bold text-gray-900">Новый пациент</h1>
        <p className="text-gray-500 text-sm mt-1">Заполните карту пациента</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <FormField
          label="ФИО"
          name="fullName"
          value={values.fullName}
          error={errors.fullName}
          touched={touched.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Иванов Иван Иванович"
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Дата рождения"
            name="birthDate"
            type="date"
            value={values.birthDate}
            error={errors.birthDate}
            touched={touched.birthDate}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          <FormField
            label="Номер полиса"
            name="policyNumber"
            value={values.policyNumber}
            error={errors.policyNumber}
            touched={touched.policyNumber}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="1234567890123456"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Телефон"
            name="phone"
            type="tel"
            value={values.phone}
            error={errors.phone}
            touched={touched.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="+7 (999) 123-45-67"
            required
          />
          <FormField
            label="Email"
            name="email"
            type="email"
            value={values.email}
            error={errors.email}
            touched={touched.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="patient@email.com"
          />
        </div>

        <FormField
          label="Адрес"
          name="address"
          as="textarea"
          value={values.address}
          error={errors.address}
          touched={touched.address}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Город, улица, дом, квартира"
        />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/patients')}
            className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Отмена
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 rounded-lg transition-colors"
          >
            {loading ? 'Сохранение...' : 'Создать карту'}
          </button>
        </div>
      </form>
    </div>
  );
}
