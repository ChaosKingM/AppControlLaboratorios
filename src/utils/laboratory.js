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

export const formatPeripherals = (perifericos = []) =>
  Array.isArray(perifericos) && perifericos.length > 0
    ? perifericos.join(' · ')
    : 'Monitor · Teclado · Mouse';
