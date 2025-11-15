export interface UserRegistrationData {
  username: string;
  email: string;
  password: string;
}

export interface ValidationErrors {
  username?: string;
  email?: string;
  password?: string;
}

export interface UseRegistrationFormResult {
  values: UserRegistrationData;
  errors: ValidationErrors;
  isValid: boolean;
  submitted: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  reset: () => void;
}