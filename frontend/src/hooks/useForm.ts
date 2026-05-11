import { useState, useCallback, type ChangeEvent } from 'react';

type ValidationRules<T> = Partial<Record<keyof T, (value: string, form: T) => string | undefined>>;

export function useForm<T extends Record<string, string>>(
  initialValues: T,
  validationRules?: ValidationRules<T>
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    if (validationRules?.[name as keyof T]) {
      const error = validationRules[name as keyof T]!(value, { ...values, [name]: value } as T);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  }, [values, validationRules]);

  const handleBlur = useCallback((e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  }, []);

  const validate = useCallback(() => {
    if (!validationRules) return true;
    const newErrors: Partial<Record<keyof T, string>> = {};
    let isValid = true;
    for (const key of Object.keys(validationRules) as (keyof T)[]) {
      const error = validationRules[key]!(values[key] as string, values);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    }
    setErrors(newErrors);
    const allTouched = Object.keys(validationRules).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);
    return isValid;
  }, [values, validationRules]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return { values, errors, touched, handleChange, handleBlur, validate, reset, setValues };
}
