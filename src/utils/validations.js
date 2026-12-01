export const ALLOWED_EMAIL_DOMAINS = ['@utr.edu.mx', '@equipo-c2.utr'];
export const MIN_PASSWORD_LENGTH = 6;
export const MIN_HOURS_USAGE = 0.5;
export const MAX_HOURS_USAGE = 12;
export const HOURS_STEP = 0.5;
export const MIN_FAILURE_DESCRIPTION_LENGTH = 5;
export const VALID_COMPUTER_EDIT_STATUSES = ['DISPONIBLE', 'MANTENIMIENTO'];
export const VALID_EQUIPMENT_STATUSES = ['DISPONIBLE', 'EN_USO', 'MANTENIMIENTO', 'BAJA'];

//Presets for the peripherals that are related to a pc
export const FAILURE_PRESETS = [
  { id: 'Teclado', label: 'Teclado', defaultDescription: 'Falla en el teclado del equipo.' },
  { id: 'Mouse', label: 'Mouse', defaultDescription: 'Falla en el mouse del equipo.' },
  { id: 'Monitor', label: 'Monitor', defaultDescription: 'Falla en el monitor del equipo.' },
  { id: 'Sin red', label: 'Sin red', defaultDescription: 'El equipo no tiene conexión a red.' },
  { id: 'Otro', label: 'Otro', defaultDescription: '' },
];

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

//Validate the materia to not typing some shit
export const validateMateria = (materia = '') => {
  const trimmed = materia.trim();

  if (!trimmed) {
    return 'Por favor escribe el nombre de la materia.';
  }

  if (trimmed.length < 2) {
    return 'La materia debe tener al menos 2 caracteres.';
  }

  return '';
};

//You must write a minimal amount of hours usage
export const validateHoursUsage = (horasUso) => {
  const numericHours = Number(horasUso);

  if (!Number.isFinite(numericHours) || numericHours < MIN_HOURS_USAGE) {
    return `Ingresa una cantidad de horas de al menos ${MIN_HOURS_USAGE} h.`;
  }

  if (numericHours > MAX_HOURS_USAGE) {
    return `El tiempo máximo permitido es de ${MAX_HOURS_USAGE} horas.`;
  }

  return '';
};

//You must write a valid materia or hour or it will fail
export const validateAssignForm = ({ materia = '', horasUso = 0 }) => {
  const errors = {};

  const materiaError = validateMateria(materia);
  if (materiaError) errors.materia = materiaError;

  const hoursError = validateHoursUsage(horasUso);
  if (hoursError) errors.horasUso = hoursError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

//To check that the user really answers something in the checkbox of the description
export const validateFailureDescription = (reporteFalla = false, descripcionFalla = '') => {
  if (!reporteFalla) {
    return '';
  }

  const trimmed = descripcionFalla.trim();

  if (!trimmed) {
    return 'Describe la falla encontrada antes de liberar el equipo.';
  }

  if (trimmed.length < MIN_FAILURE_DESCRIPTION_LENGTH) {
    return `La descripción debe tener al menos ${MIN_FAILURE_DESCRIPTION_LENGTH} caracteres.`;
  }

  return '';
};

// To check that the realeeseform didnt had any error while typing the description
export const validateReleaseForm = ({ reporteFalla = false, descripcionFalla = '' }) => {
  const errors = {};

  const descriptionError = validateFailureDescription(reporteFalla, descripcionFalla);
  if (descriptionError) errors.descripcionFalla = descriptionError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateComputerForm = ({
  numeroInventario = '',
  laboratorio = '',
  especificaciones = '',
}) => {
  const errors = {};
  const trimmedInv = numeroInventario.trim();
  const trimmedLab = laboratorio.trim();
  const trimmedSpecs = especificaciones.trim();

  if (!trimmedInv) {
    errors.numeroInventario = 'Escribe el número de inventario (ej. UTR-PC-09).';
  } else if (trimmedInv.length < 3) {
    errors.numeroInventario = 'El número de inventario debe tener al menos 3 caracteres.';
  }

  if (!trimmedLab) {
    errors.laboratorio = 'Selecciona un laboratorio.';
  }

  if (!trimmedSpecs) {
    errors.especificaciones = 'Escribe las especificaciones técnicas.';
  } else if (trimmedSpecs.length < 4) {
    errors.especificaciones = 'Ingresa especificaciones más descriptivas.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateEquipmentForm = ({
  tipo = '',
  numeroSerie = '',
  laboratorio = '',
}) => {
  const errors = {};
  const trimmedType = tipo.trim();
  const trimmedSerial = numeroSerie.trim();
  const trimmedLab = laboratorio.trim();

  if (!trimmedType) {
    errors.tipo = 'Selecciona el tipo de equipo.';
  }

  if (!trimmedSerial) {
    errors.numeroSerie = 'Escribe el número de serie (ej. PROY-2026-001).';
  } else if (trimmedSerial.length < 3) {
    errors.numeroSerie = 'El número de serie debe tener al menos 3 caracteres.';
  }

  if (!trimmedLab) {
    errors.laboratorio = 'Selecciona un laboratorio.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateEditComputerForm = ({
  laboratorio = '',
  especificaciones = '',
  estatus = '',
}) => {
  const errors = {};
  const trimmedLab = laboratorio.trim();
  const trimmedSpecs = especificaciones.trim();

  if (!trimmedLab) {
    errors.laboratorio = 'Selecciona un laboratorio.';
  }

  if (!trimmedSpecs) {
    errors.especificaciones = 'Escribe las especificaciones técnicas.';
  } else if (trimmedSpecs.length < 4) {
    errors.especificaciones = 'Ingresa especificaciones más descriptivas.';
  }

  if (estatus && !VALID_COMPUTER_EDIT_STATUSES.includes(estatus)) {
    errors.estatus = 'Solo puedes cambiar entre Disponible o Mantenimiento.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateEditEquipmentForm = ({
  tipo = '',
  numeroSerie = '',
  laboratorio = '',
  estatus = '',
}) => {
  const base = validateEquipmentForm({ tipo, numeroSerie, laboratorio });
  const errors = { ...base.errors };

  if (!estatus || !VALID_EQUIPMENT_STATUSES.includes(estatus)) {
    errors.estatus = 'Selecciona un estatus válido para el periférico.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
