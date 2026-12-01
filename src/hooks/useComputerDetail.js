import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getComputerById, getLaboratories, updateComputer } from '../services/labs';
import { mergeLabOptions } from '../utils/admin';

export default function useComputerDetail(initialComputer = null) {
  const { user, logout } = useAuth();
  const isAdmin = user?.rol === 'ADMIN';
  const computerId = initialComputer?.id;

  const [computer, setComputer] = useState(initialComputer);
  const [apiLabs, setApiLabs] = useState([]);
  const [isLoading, setIsLoading] = useState(!initialComputer);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const fetchDetail = useCallback(
    async ({ silent = false } = {}) => {
      if (!computerId) return;

      if (silent) {
        setIsRefreshing(true);
      } else if (!initialComputer) {
        setIsLoading(true);
      }
      setLoadError('');

      try {
        const [detail, labs] = await Promise.all([
          getComputerById(computerId),
          isAdmin ? getLaboratories().catch(() => []) : Promise.resolve([]),
        ]);
        if (detail) {
          setComputer(detail);
        }
        if (Array.isArray(labs) && labs.length > 0) {
          setApiLabs(labs);
        }
      } catch (error) {
        if (error?.status === 401) {
          await logout();
          return;
        }
        setLoadError(error?.message || 'No se pudo consultar el detalle del equipo.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [computerId, initialComputer, isAdmin, logout]
  );

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  const labOptions = useMemo(() => mergeLabOptions(apiLabs), [apiLabs]);

  const toggleMaintenanceStatus = useCallback(async () => {
    if (!computer || computer.estatus === 'OCUPADA') return;

    const nextStatus =
      computer.estatus === 'MANTENIMIENTO' ? 'DISPONIBLE' : 'MANTENIMIENTO';

    setIsUpdating(true);
    setActionError('');
    setSuccessMessage('');

    try {
      const response = await updateComputer(computer.id, { estatus: nextStatus });
      const updated = response?.computer || { ...computer, estatus: nextStatus };
      setComputer(updated);
      setSuccessMessage(
        nextStatus === 'MANTENIMIENTO'
          ? `${computer.numeroInventario} marcada en mantenimiento.`
          : `${computer.numeroInventario} marcada como disponible.`
      );
    } catch (error) {
      if (error?.status === 401) {
        await logout();
        return;
      }
      setActionError(error?.message || 'No se pudo cambiar el estatus del equipo.');
    } finally {
      setIsUpdating(false);
    }
  }, [computer, logout]);

  const saveComputerEdits = useCallback(
    async (payload) => {
      if (!computer) return { ok: false };

      setIsUpdating(true);
      setActionError('');
      setSuccessMessage('');

      try {
        const response = await updateComputer(computer.id, payload);
        const updated = response?.computer || { ...computer, ...payload };
        setComputer(updated);
        setSuccessMessage(
          `Cambios guardados en ${updated.numeroInventario || computer.numeroInventario}.`
        );
        return { ok: true, computer: updated };
      } catch (error) {
        if (error?.status === 401) {
          await logout();
          return { ok: false };
        }
        return {
          ok: false,
          message: error?.message || 'No se pudieron guardar los cambios.',
          fieldErrors: error?.fieldErrors || {},
        };
      } finally {
        setIsUpdating(false);
      }
    },
    [computer, logout]
  );

  const reload = useCallback(() => fetchDetail(), [fetchDetail]);
  const refresh = useCallback(() => fetchDetail({ silent: true }), [fetchDetail]);

  return {
    computer,
    isAdmin,
    labOptions,
    isLoading,
    isRefreshing,
    isUpdating,
    loadError,
    actionError,
    successMessage,
    toggleMaintenanceStatus,
    saveComputerEdits,
    reload,
    refresh,
  };
}
