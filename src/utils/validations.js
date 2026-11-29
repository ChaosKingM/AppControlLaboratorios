export const ALLOWED_EMAIL_DOMAINS = ['@utr.edu.mx', '@equipo-c2.utr'];
export const MIN_PASSWORD_LENGTH = 6;

export const formatEmail = (email = '') => email.toLocaleLowerCase().trim();

export const validateFullName = (fullName = '') => {
  const trimmedName = fullName.trim();

  if (!trimmedName) {
    return 'Por favor escribe tu nombre completo.';
  }

  if (trimmedName.length < 3) {
    return 'El nombre completo debe tener al menos 3 caracteres.';
  }

  return '';
};

export const validateMatricula = (matricula = '') => {
  const trimmedMatricula = matricula.trim();

  if (!trimmedMatricula) {
    return 'Por favor escribe tu matrícula.';
  }

  if (!/^[a-zA-Z0-9-]+$/.test(trimmedMatricula)) {
    return 'La matrícula solo debe contener letras, números o guiones.';
  }

  return '';
};

export const validateInstitutionalEmail = (email = '') => {
  const formattedEmail = formatEmail(email);

  if (!formattedEmail) {
    return 'Por favor escribe tu correo institucional.';
  }

  const matchedDomain = ALLOWED_EMAIL_DOMAINS.find((domain) =>
    formattedEmail.endsWith(domain)
  );

  if (!matchedDomain) {
    return 'Usa tu correo institucional (@utr.edu.mx).';
  }

  const localPart = formattedEmail.slice(0, -matchedDomain.length);
  if (!localPart || /\s/.test(formattedEmail)) {
    return 'Escribe una dirección de correo válida (ej. nombre@utr.edu.mx).';
  }

  return '';
};

export const validatePassword = (password = '', { requireMinLength = false } = {}) => {
  if (!password.trim()) {
    return 'Por favor escribe tu contraseña.';
  }

  if (requireMinLength && password.length < MIN_PASSWORD_LENGTH) {
    return `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  }

  return '';
};

export const validateConfirmPassword = (password = '', confirmPassword = '') => {
  if (!confirmPassword.trim()) {
    return 'Por favor confirma tu contraseña.';
  }

  if (password !== confirmPassword) {
    return 'Las contraseñas no coinciden.';
  }

  return '';
};

export const validateLoginForm = ({ email = '', password = '' }) => {
  const errors = {};

  const emailError = validateInstitutionalEmail(email);
  if (emailError) errors.email = emailError;

  const passwordError = validatePassword(password);
  if (passwordError) errors.password = passwordError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateRegisterForm = ({
  fullName = '',
  matricula = '',
  email = '',
  password = '',
  confirmPassword = '',
}) => {
  const errors = {};

  const fullNameError = validateFullName(fullName);
  if (fullNameError) errors.fullName = fullNameError;

  const matriculaError = validateMatricula(matricula);
  if (matriculaError) errors.matricula = matriculaError;

  const emailError = validateInstitutionalEmail(email);
  if (emailError) errors.email = emailError;

  const passwordError = validatePassword(password, { requireMinLength: true });
  if (passwordError) errors.password = passwordError;

  const confirmPasswordError = validateConfirmPassword(password, confirmPassword);
  if (confirmPasswordError) errors.confirmPassword = confirmPasswordError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
