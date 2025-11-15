import { useState, useEffect } from 'react';
import type { UserRegistrationData, ValidationErrors, UseRegistrationFormResult } from '../types/registration';

const initialValues: UserRegistrationData = {
  username: '',
  email: '',
  password: ''
};

function validate(values: UserRegistrationData): ValidationErrors {
  const errors: ValidationErrors = {};

  const username = values.username.trim();
  if (!username) {
    errors.username = 'El nombre es requerido';
  } else if (username.length < 3) {
    errors.username = 'Mínimo 3 caracteres';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'El correo es requerido';
  } else {
    const at = email.indexOf('@');
    const dot = email.lastIndexOf('.');
    const basicOk = at > 0 && dot > at + 1 && dot < email.length - 1;
    if (!basicOk) errors.email = 'Correo inválido';
  }

  const password = values.password;
  if (!password) {
    errors.password = 'La contraseña es requerida';
  } else if (password.length < 6) {
    errors.password = 'Mínimo 6 caracteres';
  } else {
    const chars = [...password];
    const hasUpper = chars.some(ch => ch >= 'A' && ch <= 'Z');
    const hasNumber = chars.some(ch => ch >= '0' && ch <= '9');
    if (!hasUpper) errors.password = 'Falta una mayúscula';
    else if (!hasNumber) errors.password = 'Falta un número';
  }

  return errors;
}

export function useRegistrationForm(): UseRegistrationFormResult {
  const [values, setValues] = useState<UserRegistrationData>(initialValues);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setErrors(validate(values));
  }, [values]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const currentErrors = validate(values);
    setErrors(currentErrors);
    if (Object.keys(currentErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  };

  const isValid = Object.keys(errors).length === 0 && !!values.username && !!values.email && !!values.password;

  return { values, errors, isValid, submitted, handleChange, handleSubmit, reset };
}