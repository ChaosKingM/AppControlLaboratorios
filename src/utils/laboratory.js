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

export const normalizeSearchText = (value = '') =>
  String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

export const filterComputersByQuery = (computers = [], query = '') => {
  const normalized = normalizeSearchText(query);
  if (!normalized) return computers;

  return computers.filter((item) => {
    const haystack = normalizeSearchText(
      [
        item?.numeroInventario,
        item?.laboratorio,
        item?.especificaciones,
        item?.ultimoReporteFalla,
      ].join(' ')
    );
    return haystack.includes(normalized);
  });
};

export const resolveSessionEndDate = (assignment) => {
  if (!assignment) return null;

  if (assignment.finEstimado) {
    const parsedEnd = new Date(assignment.finEstimado);
    if (!Number.isNaN(parsedEnd.getTime())) {
      return parsedEnd;
    }
  }

  if (assignment.inicio && Number.isFinite(Number(assignment.horasUso))) {
    const startDate = new Date(assignment.inicio);
    if (!Number.isNaN(startDate.getTime())) {
      return new Date(startDate.getTime() + Number(assignment.horasUso) * 3600 * 1000);
    }
  }

  return null;
};

export const formatCountdownHMS = (milliseconds = 0) => {
  const totalSeconds = Math.max(0, Math.floor(Math.abs(milliseconds) / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':');
};

export const getSessionTimerState = (assignment, nowMs = Date.now()) => {
  const endDate = resolveSessionEndDate(assignment);
  if (!endDate) {
    return {
      hasTimer: false,
      endTimeLabel: '—',
      endClockLabel: '—',
      isExpired: false,
      formattedRemaining: '00:00:00',
    };
  }

  const diffMs = endDate.getTime() - nowMs;
  const isExpired = diffMs < 0;
  const clockHours = String(endDate.getHours()).padStart(2, '0');
  const clockMinutes = String(endDate.getMinutes()).padStart(2, '0');
  const formattedHMS = formatCountdownHMS(diffMs);

  return {
    hasTimer: true,
    endTimeLabel: formatSessionStartDate(endDate.toISOString()),
    endClockLabel: `${clockHours}:${clockMinutes}`,
    isExpired,
    formattedRemaining: isExpired ? `+${formattedHMS}` : formattedHMS,
  };
};
