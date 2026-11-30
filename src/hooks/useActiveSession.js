import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { getActiveAssignments, releaseAssignment } from '../services/labs';
import { findUserActiveAssignment } from '../utils/laboratory';
import { FAILURE_PRESETS, validateReleaseForm } from '../utils/validations';

const DEFAULT_ERROR_MESSAGE =
  'No pudimos consultar tu sesión activa. Revisa tu conexión a internet e intenta de nuevo.';

export default function useActiveSession() {
  const { user, logout } = useAuth();

  const [assignment, setAssignment] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [reportFailure, setReportFailure] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState('');
  const [failureDescription, setFailureDescription] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [releaseError, setReleaseError] = useState('');
  const [isReleasing, setIsReleasing] = useState(false);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const resetReportForm = useCallback(() => {
    setReportFailure(false);
    setSelectedPreset('');
    setFailureDescription('');
    setFieldError('');
    setReleaseError('');
  }, []);

  const fetchSession = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setLoadError('');

      try {
        const assignments = await getActiveAssignments();
        const current = findUserActiveAssignment(assignments, user);
        setAssignment(current);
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
    [user, logout]
  );

  useFocusEffect(
    useCallback(() => {
      fetchSession();
    }, [fetchSession])
  );

  const toggleReportFailure = useCallback(() => {
    setReportFailure((prev) => {
      const next = !prev;
      if (!next) {
        setSelectedPreset('');
        setFailureDescription('');
        setFieldError('');
      }
      return next;
    });
    setReleaseError('');
  }, []);

  const selectFailurePreset = useCallback((presetId) => {
    setSelectedPreset(presetId);
    setFieldError('');
    setReleaseError('');

    const preset = FAILURE_PRESETS.find((item) => item.id === presetId);
    if (!preset) {
      return;
    }

    if (preset.id === 'Otro') {
      setFailureDescription('');
    } else {
      setFailureDescription(preset.defaultDescription);
    }
  }, []);

  const handleDescriptionChange = useCallback((value) => {
    setFailureDescription(value);
    setFieldError('');
    setReleaseError('');
  }, []);

  const requestRelease = useCallback(() => {
    const { isValid, errors } = validateReleaseForm({
      reporteFalla: reportFailure,
      descripcionFalla: failureDescription,
    });

    setFieldError(errors.descripcionFalla || '');
    setReleaseError('');

    if (!isValid) {
      return;
    }

    setShowConfirmModal(true);
  }, [reportFailure, failureDescription]);

  const confirmRelease = useCallback(async () => {
    if (!assignment?.assignmentId) {
      setShowConfirmModal(false);
      return;
    }

    setIsReleasing(true);
    setReleaseError('');

    try {
      await releaseAssignment(assignment.assignmentId, {
        reporteFalla: reportFailure,
        descripcionFalla: reportFailure ? failureDescription.trim() : '',
      });

      setShowConfirmModal(false);
      setAssignment(null);
      resetReportForm();
      setShowSuccessModal(true);
    } catch (error) {
      setShowConfirmModal(false);
      if (error?.status === 401) {
        await logout();
        return;
      }
      if (error?.fieldErrors?.descripcionFalla) {
        setFieldError(error.fieldErrors.descripcionFalla);
      }
      setReleaseError(error?.message || 'No se pudo liberar el equipo. Intenta de nuevo.');
    } finally {
      setIsReleasing(false);
    }
  }, [assignment?.assignmentId, reportFailure, failureDescription, resetReportForm, logout]);

  const reload = useCallback(() => fetchSession(), [fetchSession]);
  const refresh = useCallback(() => fetchSession({ silent: true }), [fetchSession]);

  return {
    assignment,
    isLoading,
    isRefreshing,
    loadError,
    reportFailure,
    selectedPreset,
    failureDescription,
    fieldError,
    releaseError,
    isReleasing,
    showConfirmModal,
    setShowConfirmModal,
    showSuccessModal,
    setShowSuccessModal,
    toggleReportFailure,
    selectFailurePreset,
    handleDescriptionChange,
    requestRelease,
    confirmRelease,
    reload,
    refresh,
  };
}
