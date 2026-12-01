import { useCallback, useMemo, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { getEquipment, getLaboratories, updateEquipment } from '../services/labs';
import { filterEquipmentByQuery, mergeLabOptions } from '../utils/admin';

export default function useAdminEquipment() {
  const { logout } = useAuth();

  const [equipmentList, setEquipmentList] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState('');
  const [labFilter, setLabFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [apiLabs, setApiLabs] = useState([]);
  const [editingEquipment, setEditingEquipment] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const fetchEquipment = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setLoadError('');

      try {
        const [items, labs] = await Promise.all([
          getEquipment({ laboratorio: labFilter, estatus: statusFilter }),
          getLaboratories().catch(() => []),
        ]);
        setEquipmentList(items);
        if (!labFilter && !statusFilter) {
          setTotalCount(items.length);
        }
        if (Array.isArray(labs) && labs.length > 0) {
          setApiLabs(labs);
        }
      } catch (error) {
        if (error?.status === 401) {
          await logout();
          return;
        }
        setLoadError(error?.message || 'No pudimos cargar el inventario de periféricos.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [labFilter, statusFilter, logout]
  );

  useFocusEffect(
    useCallback(() => {
      fetchEquipment();
    }, [fetchEquipment])
  );

  const labOptions = useMemo(() => mergeLabOptions(apiLabs), [apiLabs]);
  const filterLabOptions = useMemo(
    () => mergeLabOptions(apiLabs, { includeAll: true }),
    [apiLabs]
  );
  const filteredEquipment = useMemo(
    () => filterEquipmentByQuery(equipmentList, search),
    [equipmentList, search]
  );

  const handleSaveEquipment = useCallback(
    async (equipmentId, payload) => {
      setIsSaving(true);
      setActionError('');
      setSuccessMessage('');

      try {
        const response = await updateEquipment(equipmentId, payload);
        const updated = response?.equipment;

        if (updated) {
          setEquipmentList((prev) =>
            prev
              .map((item) => (item.id === equipmentId ? updated : item))
              .filter(
                (item) =>
                  (!labFilter || item.laboratorio === labFilter) &&
                  (!statusFilter || item.estatus === statusFilter)
              )
          );
          setSuccessMessage(`${updated.tipo} (${updated.numeroSerie}) actualizado.`);
        } else {
          await fetchEquipment({ silent: true });
          setSuccessMessage('Periférico actualizado correctamente.');
        }

        setEditingEquipment(null);
        return { ok: true };
      } catch (error) {
        if (error?.status === 401) {
          setEditingEquipment(null);
          await logout();
          return { ok: false };
        }
        return {
          ok: false,
          message: error?.message || 'No se pudo actualizar el periférico.',
          fieldErrors: error?.fieldErrors || {},
        };
      } finally {
        setIsSaving(false);
      }
    },
    [labFilter, statusFilter, fetchEquipment, logout]
  );

  const clearFilters = useCallback(() => {
    setSearch('');
    setLabFilter('');
    setStatusFilter('');
  }, []);

  const reload = useCallback(() => fetchEquipment(), [fetchEquipment]);
  const refresh = useCallback(() => fetchEquipment({ silent: true }), [fetchEquipment]);

  return {
    equipmentList: filteredEquipment,
    totalCount,
    search,
    setSearch,
    labFilter,
    setLabFilter,
    statusFilter,
    setStatusFilter,
    labOptions,
    filterLabOptions,
    editingEquipment,
    setEditingEquipment,
    isLoading,
    isRefreshing,
    isSaving,
    loadError,
    actionError,
    successMessage,
    hasActiveFilters: Boolean(labFilter || statusFilter || search.trim()),
    clearFilters,
    handleSaveEquipment,
    reload,
    refresh,
  };
}
