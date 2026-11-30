export const STATUS_OPTIONS = [
  { value: '', label: 'Todos' },
  { value: 'DISPONIBLE', label: 'Disponible', dotColor: '#12B76A' },
  { value: 'OCUPADA', label: 'Ocupada', dotColor: '#F04438' },
  { value: 'MANTENIMIENTO', label: 'Mantenimiento', dotColor: '#F79009' },
];

export const LEGEND_ITEMS = STATUS_OPTIONS.filter((opt) => Boolean(opt.value));

export const deriveLaboratories = (computers = []) => [
  ...new Set(computers.map((item) => item?.laboratorio).filter(Boolean)),
];

export const findUserActiveAssignment = (assignments = [], user = null) => {
  if (!Array.isArray(assignments) || assignments.length === 0) {
    return null;
  }

  const byUserId = assignments.find((item) => item?.userId === user?.id);
  if (byUserId) {
    return byUserId;
  }

  return user?.rol === 'USER' ? assignments[0] || null : null;
};

export const buildLabOptions = (laboratories = []) => [
  { value: '', label: 'Todos' },
  ...laboratories.map((lab) => ({ value: lab, label: lab })),
];

export const getStatusLabel = (statusValue = '') =>
  STATUS_OPTIONS.find((opt) => opt.value === statusValue)?.label || 'Todos';

export const padGridData = (computers = []) => {
  if (computers.length % 2 === 1) {
    return [...computers, { id: '__spacer__', isSpacer: true }];
  }
  return computers;
};

//Format peripheral to accept an array with a length superior to 0
export const formatPeripherals = (perifericos = []) =>
  Array.isArray(perifericos) && perifericos.length > 0
    ? perifericos.join(' · ')
    : 'Monitor · Teclado · Mouse';

//Obtain the list of peripherals
export const getPeripheralsList = (perifericos = []) =>
  Array.isArray(perifericos) && perifericos.length > 0
    ? perifericos
    : ['Monitor', 'Teclado', 'Mouse'];

// Format the hours of assigned item
export const formatHoursLabel = (hours) => {
  const numeric = Number(hours);
  if (!Number.isFinite(numeric)) {
    return '0 horas';
  }
  const formatted = Number.isInteger(numeric) ? String(numeric) : numeric.toFixed(1);
  return `${formatted} ${numeric === 1 ? 'hora' : 'horas'}`;
};

const SHORT_MONTHS_ES = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
];

export const formatSessionStartDate = (isoDate) => {
  if (!isoDate) {
    return '—';
  }

  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return '—';
  }

  const day = date.getDate();
  const month = SHORT_MONTHS_ES[date.getMonth()];
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${day} ${month} · ${hours}:${minutes}`;
};
