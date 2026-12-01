import { useCallback, useMemo, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import {
  getActiveAssignments,
  getComputers,
  getLaboratories,
  releaseAssignment,
} from '../services/labs';
import {
  countComputersByStatus,
  filterAssignmentsByQuery,
  formatTimeHHMM,
  mergeLabOptions,
} from '../utils/admin';

const AUTO_REFRESH_MS = 30000;

export default function useAdminAssignments() {
  const { logout } = useAuth();

  const [search, setSearch] = useState('');
  const [selectedLab, setSelectedLab] = useState('');
  const [apiLabs, setApiLabs] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [computers, setComputers] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');

  const [targetAssignment, setTargetAssignment] = useState(null);
  const [isReleasing, setIsReleasing] = useState(false);
  const [releasedPcName, setReleasedPcName] = useState('');

  const fetchMonitor = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setLoadError('');

      try {
        const [assignmentsData, computersData, labsData] = await Promise.all([
          getActiveAssignments({ laboratorio: selectedLab }),
          getComputers({ laboratorio: selectedLab }),
          getLaboratories().catch(() => []),
        ]);

        setAssignments(assignmentsData);
        setComputers(computersData);
        if (labsData.length > 0) {
          setApiLabs(labsData);
        }
        setLastUpdated(new Date());
      } catch (error) {
        if (error?.status === 401) {
          await logout();
          return;
        }
        setLoadError(error?.message || 'No pudimos cargar las asignaciones activas.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [selectedLab, logout]
  );

  useFocusEffect(
    useCallback(() => {
      fetchMonitor();
      const interval = setInterval(() => {
        fetchMonitor({ silent: true });
      }, AUTO_REFRESH_MS);

      return () => clearInterval(interval);
    }, [fetchMonitor])
  );

  const labOptions = useMemo(
    () => mergeLabOptions(apiLabs, { includeAll: true }),
    [apiLabs]
  );

  const filteredAssignments = useMemo(
    () => filterAssignmentsByQuery(assignments, search),
    [assignments, search]
  );

  const counts = useMemo(() => countComputersByStatus(computers), [computers]);
  const lastUpdatedLabel = useMemo(() => formatTimeHHMM(lastUpdated), [lastUpdated]);

  const confirmForceRelease = useCallback(async () => {
    if (!targetAssignment?.assignmentId) {
      setTargetAssignment(null);
      return;
    }

    setIsReleasing(true);
    setActionError('');

    try {
      await releaseAssignment(targetAssignment.assignmentId, {
        reporteFalla: false,
        descripcionFalla: '',
      });

      const releasedName = targetAssignment.pc || 'el equipo';
      setTargetAssignment(null);
      setReleasedPcName(releasedName);
      await fetchMonitor({ silent: true });
    } catch (error) {
      setTargetAssignment(null);
      if (error?.status === 401) {
        await logout();
        return;
      }
      setActionError(error?.message || 'No se pudo liberar el equipo.');
    } finally {
      setIsReleasing(false);
    }
  }, [targetAssignment, fetchMonitor, logout]);

  const clearFilters = useCallback(() => {
    setSearch('');
    setSelectedLab('');
  }, []);

  const reload = useCallback(() => fetchMonitor(), [fetchMonitor]);
  const refresh = useCallback(() => fetchMonitor({ silent: true }), [fetchMonitor]);

  return {
    search,
    setSearch,
    selectedLab,
    setSelectedLab,
    labOptions,
    assignments: filteredAssignments,
    counts,
    lastUpdatedLabel,
    hasActiveFilters: Boolean(selectedLab || search.trim()),
    isLoading,
    isRefreshing,
    loadError,
    actionError,
    setActionError,
    targetAssignment,
    setTargetAssignment,
    isReleasing,
    releasedPcName,
    setReleasedPcName,
    confirmForceRelease,
    clearFilters,
    reload,
    refresh,
  };
}
