import { useCallback, useMemo, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import {
  getActiveAssignments,
  getComputers,
  getLaboratories,
} from '../services/labs';
import {
  buildLabOptions,
  deriveLaboratories,
  filterComputersByQuery,
  findUserActiveAssignment,
  getStatusLabel,
  padGridData,
} from '../utils/laboratory';

const DEFAULT_ERROR_MESSAGE =
  'No pudimos cargar las estaciones. Revisa tu conexión a internet e intenta de nuevo.';

//Este es el código que se encarga de recuperar toda la información de las computadoras
export default function useLaboratories() {
  const { user, logout } = useAuth();

  const [computers, setComputers] = useState([]);
  const [laboratories, setLaboratories] = useState([]);
  const [activeAssignment, setActiveAssignment] = useState(null);

  const [search, setSearch] = useState('');
  const [selectedLab, setSelectedLab] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState('');

  const fetchData = useCallback(
    //Para indicar que se está refresheando el request
    async ({ silent = false } = {}) => {
      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setLoadError('');

      try {
        const [computersData, labsData, assignmentsData] = await Promise.all([
          //Obtener todos las respuestas de las peticiones
          getComputers({
            laboratorio: selectedLab,
            estatus: selectedStatus,
          }),
          getLaboratories().catch(() => []),
          getActiveAssignments().catch(() => []),
        ]);

        setComputers(computersData);

        //Validación
        if (labsData.length > 0) {
          setLaboratories(labsData);
        } else if (computersData.length > 0) {
          const derivedLabs = deriveLaboratories(computersData);
          setLaboratories((prev) => (prev.length > 0 ? prev : derivedLabs));
        }

        setActiveAssignment(findUserActiveAssignment(assignmentsData, user));
      } catch (error) {
        if (error?.status === 401) {
          await logout();
          return;
        }
        setLoadError(error?.message || DEFAULT_ERROR_MESSAGE);
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [selectedLab, selectedStatus, user, logout]
  );

  //Cada vez que se abre se reinicia todo, así que no hay problema de que se dejen espacios llenos
  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  const labOptions = useMemo(() => buildLabOptions(laboratories), [laboratories]);
  const filteredComputers = useMemo(
    () => filterComputersByQuery(computers, search),
    [computers, search]
  );
  const gridData = useMemo(() => padGridData(filteredComputers), [filteredComputers]);
  const selectedStatusLabel = getStatusLabel(selectedStatus);
  const hasActiveFilters = Boolean(selectedLab || selectedStatus || search.trim());

  const clearFilters = useCallback(() => {
    setSearch('');
    setSelectedLab('');
    setSelectedStatus('');
  }, []);

  const toggleLegendStatus = useCallback((statusValue) => {
    setSelectedStatus((prev) => (prev === statusValue ? '' : statusValue));
  }, []);

  const reload = useCallback(() => fetchData(), [fetchData]);
  const refresh = useCallback(() => fetchData({ silent: true }), [fetchData]);

  return {
    computers: filteredComputers,
    gridData,
    labOptions,
    activeAssignment,
    search,
    setSearch,
    selectedLab,
    setSelectedLab,
    selectedStatus,
    setSelectedStatus,
    selectedStatusLabel,
    hasActiveFilters,
    isLoading,
    isRefreshing,
    loadError,
    clearFilters,
    toggleLegendStatus,
    reload,
    refresh,
  };
}
