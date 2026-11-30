import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { createComputer, getLaboratories } from '../services/labs';
import { COMPUTER_PERIPHERAL_OPTIONS, mergeLabOptions } from '../utils/admin';
import { validateComputerForm } from '../utils/validations';

export default function useRegisterComputer({ onCreated, externalLabOptions = null } = {}) {
  const { logout } = useAuth();

  const [numeroInventario, setNumeroInventario] = useState('');
  const [laboratorio, setLaboratorio] = useState('Lab-A');
  const [especificaciones, setEspecificaciones] = useState('');
  const [perifericos, setPerifericos] = useState([...COMPUTER_PERIPHERAL_OPTIONS]);

  const [apiLabs, setApiLabs] = useState([]);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (externalLabOptions) {
      if (externalLabOptions.length > 0) {
        setLaboratorio((prev) => prev || externalLabOptions[0].value);
      }
      return;
    }

    getLaboratories()
      .then((labs) => {
        if (labs.length > 0) {
          setApiLabs(labs);
          setLaboratorio((prev) => prev || labs[0]);
        }
      })
      .catch(() => {});
  }, [externalLabOptions]);

  const labOptions = useMemo(
    () => externalLabOptions || mergeLabOptions(apiLabs),
    [externalLabOptions, apiLabs]
  );

  const clearFeedback = useCallback((field) => {
    if (field) {
      setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
    }
    setApiError('');
    setSuccessMessage('');
  }, []);

  const handleInventoryChange = useCallback(
    (value) => {
      setNumeroInventario(value);
      clearFeedback('numeroInventario');
    },
    [clearFeedback]
  );

  const handleLabChange = useCallback(
    (value) => {
      setLaboratorio(value);
      clearFeedback('laboratorio');
    },
    [clearFeedback]
  );

  const handleSpecsChange = useCallback(
    (value) => {
      setEspecificaciones(value);
      clearFeedback('especificaciones');
    },
    [clearFeedback]
  );

  const togglePeripheral = useCallback((item) => {
    setPerifericos((prev) =>
      prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
    );
    setSuccessMessage('');
  }, []);

  const submit = useCallback(async () => {
    const { isValid, errors: nextErrors } = validateComputerForm({
      numeroInventario,
      laboratorio,
      especificaciones,
    });

    setErrors(nextErrors);
    setApiError('');
    setSuccessMessage('');

    if (!isValid) {
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createComputer({
        numeroInventario: numeroInventario.trim(),
        laboratorio: laboratorio.trim(),
        especificaciones: especificaciones.trim(),
        perifericosIncluidos: perifericos,
      });

      setNumeroInventario('');
      setEspecificaciones('');
      setPerifericos([...COMPUTER_PERIPHERAL_OPTIONS]);
      setSuccessMessage(
        `Computadora ${created?.numeroInventario || numeroInventario.trim()} registrada con éxito.`
      );
      onCreated?.(created);
    } catch (error) {
      if (error?.status === 401) {
        await logout();
        return;
      }
      if (error?.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...error.fieldErrors }));
      }
      setApiError(error?.message || 'No se pudo registrar la computadora.');
    } finally {
      setIsSubmitting(false);
    }
  }, [numeroInventario, laboratorio, especificaciones, perifericos, logout, onCreated]);

  return {
    numeroInventario,
    laboratorio,
    especificaciones,
    perifericos,
    labOptions,
    errors,
    apiError,
    successMessage,
    isSubmitting,
    handleInventoryChange,
    handleLabChange,
    handleSpecsChange,
    togglePeripheral,
    submit,
  };
}
