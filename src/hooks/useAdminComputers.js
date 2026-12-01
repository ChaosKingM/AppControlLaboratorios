import { useCallback, useMemo, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { getComputers, getLaboratories, updateComputer } from '../services/labs';
import { mergeLabOptions } from '../utils/admin';
import { filterComputersByQuery } from '../utils/laboratory';

export default function useAdminComputers() {
  const { logout } = useAuth();

  const [computers, setComputers] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [apiLabs, setApiLabs] = useState([]);
  const [editingComputer, setEditingComputer] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [togglingId, setTogglingId] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const fetchComputers = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setLoadError('');

      try {
        const [list, labs] = await Promise.all([
          getComputers({ estatus: statusFilter }),
          getLaboratories().catch(() => []),
        ]);
        setComputers(list);
        if (!statusFilter) {
          setTotalCount(list.length);
        }
        if (Array.isArray(labs) && labs.length > 0) {
          setApiLabs(labs);
        }
      } catch (error) {
        if (error?.status === 401) {
          await logout();
          return;
        }
        setLoadError(error?.message || 'No pudimos cargar el inventario de computadoras.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [statusFilter, logout]
  );

  useFocusEffect(
    useCallback(() => {
      fetchComputers();
    }, [fetchComputers])
  );

  const labOptions = useMemo(() => mergeLabOptions(apiLabs), [apiLabs]);
  const filteredComputers = useMemo(
    () => filterComputersByQuery(computers, search),
    [computers, search]
  );

  const handleQuickToggleStatus = useCallback(
    async (computer) => {
      if (!computer || computer.estatus === 'OCUPADA') return;

      const nextStatus =
        computer.estatus === 'MANTENIMIENTO' ? 'DISPONIBLE' : 'MANTENIMIENTO';

      setTogglingId(computer.id);
      setActionError('');
      setSuccessMessage('');

      try {
        const response = await updateComputer(computer.id, { estatus: nextStatus });
        const updated = response?.computer || { ...computer, estatus: nextStatus };

        setComputers((prev) =>
          prev
            .map((item) => (item.id === computer.id ? updated : item))
            .filter((item) => (!statusFilter ? true : item.estatus === statusFilter))
        );
        setSuccessMessage(
          nextStatus === 'MANTENIMIENTO'
            ? `${computer.numeroInventario} pasada a mantenimiento.`
            : `${computer.numeroInventario} marcada como disponible.`
        );
      } catch (error) {
        if (error?.status === 401) {
          await logout();
          return;
        }
        setActionError(error?.message || 'No se pudo cambiar el estatus de la computadora.');
      } finally {
        setTogglingId(null);
      }
    },
    [statusFilter, logout]
  );

  const handleSaveComputer = useCallback(
    async (computerId, payload) => {
      setIsSaving(true);
      setActionError('');
      setSuccessMessage('');

      try {
        const response = await updateComputer(computerId, payload);
        const updated = response?.computer;

        if (updated) {
          setComputers((prev) =>
            prev
              .map((item) => (item.id === computerId ? updated : item))
              .filter((item) => (!statusFilter ? true : item.estatus === statusFilter))
          );
          setSuccessMessage(`${updated.numeroInventario} actualizada correctamente.`);
        } else {
          await fetchComputers({ silent: true });
          setSuccessMessage('Computadora actualizada correctamente.');
        }

        setEditingComputer(null);
        return { ok: true };
      } catch (error) {
        if (error?.status === 401) {
          setEditingComputer(null);
          await logout();
          return { ok: false };
        }
        return {
          ok: false,
          message: error?.message || 'No se pudo actualizar la computadora.',
          fieldErrors: error?.fieldErrors || {},
        };
      } finally {
        setIsSaving(false);
      }
    },
    [statusFilter, fetchComputers, logout]
  );

  const clearFilters = useCallback(() => {
    setSearch('');
    setStatusFilter('');
  }, []);

  const reload = useCallback(() => fetchComputers(), [fetchComputers]);
  const refresh = useCallback(() => fetchComputers({ silent: true }), [fetchComputers]);

  return {
    computers: filteredComputers,
    totalCount,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    labOptions,
    editingComputer,
    setEditingComputer,
    isLoading,
    isRefreshing,
    isSaving,
    togglingId,
    loadError,
    actionError,
    successMessage,
    hasActiveFilters: Boolean(statusFilter || search.trim()),
    clearFilters,
    handleQuickToggleStatus,
    handleSaveComputer,
    reload,
    refresh,
  };
}
