import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  getUserById,
  getUsers,
  updateUserRole,
  updateUserStatus,
} from '../services/users';
import { buildUserQueryParams } from '../utils/admin';

export default function useAdminUsers() {
  const { user: currentUser, logout } = useAuth();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const [draftRoles, setDraftRoles] = useState({});
  const [rolePickerUser, setRolePickerUser] = useState(null);
  const [confirmRoleUser, setConfirmRoleUser] = useState(null);
  const [confirmStatusUser, setConfirmStatusUser] = useState(null);

  const [detailUser, setDetailUser] = useState(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSavingRole, setIsSavingRole] = useState(false);
  const [isSavingStatus, setIsSavingStatus] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchUsers = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setLoadError('');

      try {
        const params = buildUserQueryParams({
          search: debouncedSearch,
          filter: activeFilter,
        });
        const data = await getUsers(params);
        setUsers(data);
      } catch (error) {
        if (error?.status === 401) {
          await logout();
          return;
        }
        setLoadError(error?.message || 'No pudimos cargar la lista de usuarios.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [debouncedSearch, activeFilter, logout]
  );

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSelectDraftRole = useCallback((userId, nextRole) => {
    setDraftRoles((prev) => ({ ...prev, [userId]: nextRole }));
    setActionError('');
    setSuccessMessage('');
  }, []);

  const handleRequestSaveRole = useCallback(
    (targetUser) => {
      const nextRole = draftRoles[targetUser.id];
      if (!nextRole || nextRole === targetUser.rol) {
        return;
      }
      setConfirmRoleUser({ ...targetUser, nextRole });
    },
    [draftRoles]
  );

  const confirmRoleChange = useCallback(async () => {
    if (!confirmRoleUser) {
      return;
    }

    setIsSavingRole(true);
    setActionError('');
    setSuccessMessage('');

    try {
      await updateUserRole(confirmRoleUser.id, confirmRoleUser.nextRole);

      setUsers((prev) =>
        prev.map((item) =>
          item.id === confirmRoleUser.id
            ? { ...item, rol: confirmRoleUser.nextRole }
            : item
        )
      );
      setDetailUser((prev) =>
        prev && prev.id === confirmRoleUser.id
          ? { ...prev, rol: confirmRoleUser.nextRole }
          : prev
      );
      setDraftRoles((prev) => {
        const updated = { ...prev };
        delete updated[confirmRoleUser.id];
        return updated;
      });
      setSuccessMessage(
        `Rol de ${confirmRoleUser.nombre} actualizado a ${confirmRoleUser.nextRole}.`
      );
      setConfirmRoleUser(null);
    } catch (error) {
      setConfirmRoleUser(null);
      if (error?.status === 401) {
        await logout();
        return;
      }
      setActionError(error?.message || 'No se pudo cambiar el rol del usuario.');
    } finally {
      setIsSavingRole(false);
    }
  }, [confirmRoleUser, logout]);

  const handleRequestToggleStatus = useCallback(
    (targetUser) => {
      if (!targetUser || targetUser.id === currentUser?.id) {
        return;
      }
      const nextActive = targetUser.activo === false;
      setConfirmStatusUser({ ...targetUser, nextActive });
      setActionError('');
      setSuccessMessage('');
    },
    [currentUser?.id]
  );

  const confirmStatusChange = useCallback(async () => {
    if (!confirmStatusUser) {
      return;
    }

    setIsSavingStatus(true);
    setActionError('');
    setSuccessMessage('');

    try {
      const response = await updateUserStatus(
        confirmStatusUser.id,
        confirmStatusUser.nextActive
      );
      const updatedUser = response?.user || {
        ...confirmStatusUser,
        activo: confirmStatusUser.nextActive,
      };

      setUsers((prev) =>
        prev
          .map((item) =>
            item.id === confirmStatusUser.id
              ? { ...item, activo: updatedUser.activo }
              : item
          )
          .filter((item) => {
            if (activeFilter === 'active') return item.activo !== false;
            if (activeFilter === 'inactive') return item.activo === false;
            return true;
          })
      );
      setDetailUser((prev) =>
        prev && prev.id === confirmStatusUser.id
          ? { ...prev, activo: updatedUser.activo }
          : prev
      );
      setSuccessMessage(
        updatedUser.activo
          ? `Cuenta de ${confirmStatusUser.nombre} activada.`
          : `Cuenta de ${confirmStatusUser.nombre} desactivada.`
      );
      setConfirmStatusUser(null);
    } catch (error) {
      setConfirmStatusUser(null);
      if (error?.status === 401) {
        await logout();
        return;
      }
      setActionError(error?.message || 'No se pudo actualizar el estatus del usuario.');
    } finally {
      setIsSavingStatus(false);
    }
  }, [confirmStatusUser, activeFilter, logout]);

  const openUserDetail = useCallback(
    async (targetUser) => {
      if (!targetUser?.id) return;

      setDetailUser(targetUser);
      setDetailError('');
      setIsLoadingDetail(true);

      try {
        const freshUser = await getUserById(targetUser.id);
        if (freshUser) {
          setDetailUser(freshUser);
        }
      } catch (error) {
        if (error?.status === 401) {
          setDetailUser(null);
          await logout();
          return;
        }
        setDetailError(error?.message || 'No se pudo consultar el detalle del usuario.');
      } finally {
        setIsLoadingDetail(false);
      }
    },
    [logout]
  );

  const closeUserDetail = useCallback(() => {
    setDetailUser(null);
    setDetailError('');
  }, []);

  const clearFilters = useCallback(() => {
    setSearch('');
    setDebouncedSearch('');
    setActiveFilter('all');
  }, []);

  const reload = useCallback(() => fetchUsers(), [fetchUsers]);
  const refresh = useCallback(() => fetchUsers({ silent: true }), [fetchUsers]);

  return {
    currentUserId: currentUser?.id,
    users,
    search,
    setSearch,
    activeFilter,
    setActiveFilter,
    draftRoles,
    rolePickerUser,
    setRolePickerUser,
    confirmRoleUser,
    setConfirmRoleUser,
    confirmStatusUser,
    setConfirmStatusUser,
    detailUser,
    isLoadingDetail,
    detailError,
    isLoading,
    isRefreshing,
    isSavingRole,
    isSavingStatus,
    loadError,
    actionError,
    successMessage,
    hasActiveFilters: Boolean(search.trim() || activeFilter !== 'all'),
    handleSelectDraftRole,
    handleRequestSaveRole,
    confirmRoleChange,
    handleRequestToggleStatus,
    confirmStatusChange,
    openUserDetail,
    closeUserDetail,
    clearFilters,
    reload,
    refresh,
  };
}
