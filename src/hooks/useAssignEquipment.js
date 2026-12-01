import { useCallback, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { assignComputer } from '../services/labs';
import {
  HOURS_STEP,
  MAX_HOURS_USAGE,
  MIN_HOURS_USAGE,
  validateAssignForm,
} from '../utils/validations';

export default function useAssignEquipment(computer, { onSuccess } = {}) {
  const { logout } = useAuth();

  const [materia, setMateria] = useState('');
  const [horasUso, setHorasUso] = useState(2);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearFieldError = useCallback((field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
    setApiError('');
  }, []);

  const handleMateriaChange = useCallback(
    (value) => {
      setMateria(value);
      clearFieldError('materia');
    },
    [clearFieldError]
  );

  const incrementHours = useCallback(() => {
    setHorasUso((prev) => {
      const next = Math.min(MAX_HOURS_USAGE, Number((prev + HOURS_STEP).toFixed(1)));
      return next;
    });
    clearFieldError('horasUso');
  }, [clearFieldError]);

  const decrementHours = useCallback(() => {
    setHorasUso((prev) => {
      const next = Math.max(MIN_HOURS_USAGE, Number((prev - HOURS_STEP).toFixed(1)));
      return next;
    });
    clearFieldError('horasUso');
  }, [clearFieldError]);

  const submitAssignment = useCallback(async () => {
    if (!computer?.id) {
      setApiError('No se encontró el equipo seleccionado.');
      return;
    }

    const { isValid, errors: nextErrors } = validateAssignForm({
      materia,
      horasUso,
    });

    setErrors(nextErrors);
    setApiError('');

    if (!isValid) {
      return;
    }

    setIsSubmitting(true);
    try {
      const assignment = await assignComputer({
        computerId: computer.id,
        materia: materia.trim(),
        horasUso,
      });
      onSuccess?.(assignment);
    } catch (error) {
      if (error?.status === 401) {
        await logout();
        return;
      }

      if (error?.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...error.fieldErrors }));
      }
      setApiError(error?.message || 'No se pudo asignar el equipo. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  }, [computer?.id, materia, horasUso, onSuccess, logout]);

  return {
    materia,
    horasUso,
    errors,
    apiError,
    isSubmitting,
    canDecrement: horasUso > MIN_HOURS_USAGE,
    canIncrement: horasUso < MAX_HOURS_USAGE,
    handleMateriaChange,
    incrementHours,
    decrementHours,
    submitAssignment,
  };
}
