import { normalizeSearchText } from './laboratory.js';

export const ADMIN_TABS = [
  { id: 'computers', label: 'Computadoras' },
  { id: 'equipment', label: 'Periféricos' },
  { id: 'monitor', label: 'Monitor' },
  { id: 'users', label: 'Usuarios' },
];

export const DEFAULT_LABS = ['Lab-A', 'Lab-B', 'Lab-C', 'Redes'];

export const COMPUTER_PERIPHERAL_OPTIONS = ['Monitor', 'Teclado', 'Mouse'];

export const EQUIPMENT_TYPE_OPTIONS = [
  { value: 'Proyector', label: 'Proyector' },
  { value: 'Cable HDMI', label: 'Cable HDMI' },
  { value: 'Switch', label: 'Switch' },
  { value: 'Adaptador', label: 'Adaptador' },
  { value: 'Bocinas', label: 'Bocinas' },
  { value: 'Otro', label: 'Otro' },
];

export const USER_FILTER_CHIPS = [
  { id: 'all', label: 'Todos' },
  { id: 'ADMIN', label: 'ADMIN' },
  { id: 'USER', label: 'USER' },
  { id: 'active', label: 'Activos' },
  { id: 'inactive', label: 'Inactivos' },
];

export const USER_ROLE_OPTIONS = [
  { value: 'USER', label: 'USER' },
  { value: 'ADMIN', label: 'ADMIN' },
];

export const COMPUTER_INVENTORY_FILTERS = [
  { id: '', label: 'Todas' },
  { id: 'DISPONIBLE', label: 'Disponible' },
  { id: 'OCUPADA', label: 'En uso' },
  { id: 'MANTENIMIENTO', label: 'Mantenimiento' },
];

export const COMPUTER_EDIT_STATUS_OPTIONS = [
  { value: 'DISPONIBLE', label: 'DISPONIBLE' },
  { value: 'MANTENIMIENTO', label: 'MANTENIMIENTO' },
];

export const EQUIPMENT_STATUS_OPTIONS = [
  { value: 'DISPONIBLE', label: 'DISPONIBLE' },
  { value: 'EN_USO', label: 'EN_USO' },
  { value: 'MANTENIMIENTO', label: 'MANTENIMIENTO' },
  { value: 'BAJA', label: 'BAJA' },
];

export const EQUIPMENT_FILTER_CHIPS = [
  { id: '', label: 'Todos' },
  { id: 'DISPONIBLE', label: 'Disponible' },
  { id: 'EN_USO', label: 'En uso' },
  { id: 'MANTENIMIENTO', label: 'Mant.' },
  { id: 'BAJA', label: 'Baja' },
];

export const getEquipmentStatusLabel = (status = '') => {
  switch (status) {
    case 'DISPONIBLE':
      return 'DISPONIBLE';
    case 'EN_USO':
      return 'EN USO';
    case 'MANTENIMIENTO':
      return 'MANTENIMIENTO';
    case 'BAJA':
      return 'BAJA';
    default:
      return status || '—';
  }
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

export const formatShortDateES = (isoDate) => {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  const day = date.getDate();
  const month = SHORT_MONTHS_ES[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

export const mergeLabOptions = (apiLabs = [], { includeAll = false } = {}) => {
  const uniqueLabs = [...new Set([...(Array.isArray(apiLabs) ? apiLabs : []), ...DEFAULT_LABS])]
    .filter(Boolean);

  const items = uniqueLabs.map((lab) => ({ value: lab, label: lab }));
  return includeAll ? [{ value: '', label: 'Todos' }, ...items] : items;
};

export const countComputersByStatus = (computers = []) => {
  return computers.reduce(
    (acc, item) => {
      if (item?.estatus === 'OCUPADA') acc.occupied += 1;
      else if (item?.estatus === 'DISPONIBLE') acc.available += 1;
      else if (item?.estatus === 'MANTENIMIENTO') acc.maintenance += 1;
      return acc;
    },
    { occupied: 0, available: 0, maintenance: 0 }
  );
};

export const formatTimeHHMM = (value) => {
  if (!value) {
    return '--:--';
  }
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '--:--';
  }
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

export const buildUserQueryParams = ({ search = '', filter = 'all' } = {}) => {
  const params = { search: search.trim(), rol: '', activo: '' };
  if (filter === 'ADMIN' || filter === 'USER') {
    params.rol = filter;
  } else if (filter === 'active') {
    params.activo = 'true';
  } else if (filter === 'inactive') {
    params.activo = 'false';
  }
  return params;
};

export const filterEquipmentByQuery = (equipmentList = [], query = '') => {
  const normalized = normalizeSearchText(query);
  if (!normalized) return equipmentList;

  return equipmentList.filter((item) => {
    const haystack = normalizeSearchText(
      [item?.tipo, item?.numeroSerie, item?.laboratorio, item?.descripcion].join(' ')
    );
    return haystack.includes(normalized);
  });
};

export const filterAssignmentsByQuery = (assignments = [], query = '') => {
  const normalized = normalizeSearchText(query);
  if (!normalized) return assignments;

  return assignments.filter((item) => {
    const haystack = normalizeSearchText(
      [
        item?.pc,
        item?.laboratorio,
        item?.usuario,
        item?.matricula,
        item?.materia,
      ].join(' ')
    );
    return haystack.includes(normalized);
  });
};
