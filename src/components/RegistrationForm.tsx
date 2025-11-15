import { useRegistrationForm } from '../hooks/useRegistrationForm';
import { Alert } from './Alert';

export function RegistrationForm() {
  const { values, errors, isValid, submitted, handleChange, handleSubmit, reset } = useRegistrationForm();

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-xl shadow-md p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Registro</h1>
        <p className="text-sm text-gray-500">Crea tu cuenta para continuar</p>
      </div>

      {submitted && (
        <Alert type="success" onClose={reset}>
          ¡Registro exitoso! ¡Bienvenido, <span className="font-semibold">{values.username}</span>!
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1">
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">Nombre de usuario</label>
          <input
            id="username"
            name="username"
            type="text"
            value={values.username}
            onChange={handleChange}
            className={`w-full rounded-md border px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-primary/60 ${errors.username ? 'border-red-400' : 'border-gray-300'}`}
            placeholder="Ej: maria123"
            autoComplete="off"
          />
          {errors.username && <p className="text-xs text-red-600">{errors.username}</p>}
        </div>

        <div className="space-y-1">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Correo electrónico</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            className={`w-full rounded-md border px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-primary/60 ${errors.email ? 'border-red-400' : 'border-gray-300'}`}
            placeholder="ejemplo@correo.com"
            autoComplete="off"
          />
          {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            className={`w-full rounded-md border px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-primary/60 ${errors.password ? 'border-red-400' : 'border-gray-300'}`}
            placeholder="Mínimo 6 caracteres"
          />
          {errors.password && <p className="text-xs text-red-600">{errors.password}</p>}
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className={`w-full rounded-md py-2 text-sm font-semibold text-white transition ${isValid ? 'bg-primary hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}
        >
          Registrar
        </button>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={reset}
          className="text-xs text-gray-500 hover:text-gray-700 underline"
        >
            Limpiar formulario
        </button>
      </div>
    </div>
  );
}