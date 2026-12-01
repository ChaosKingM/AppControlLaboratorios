import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { createEquipment, getLaboratories } from '../services/labs';
import { EQUIPMENT_TYPE_OPTIONS, mergeLabOptions } from '../utils/admin';
import { validateEquipmentForm } from '../utils/validations';

export default function useRegisterEquipment({ onCreated, externalLabOptions = null } = {}) {
  const { logout } = useAuth();

  const [tipo, setTipo] = useState(EQUIPMENT_TYPE_OPTIONS[0].value);
  const [numeroSerie, setNumeroSerie] = useState('');
  const [laboratorio, setLaboratorio] = useState('Lab-A');
  const [descripcion, setDescripcion] = useState('');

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

  const handleTypeChange = useCallback(
    (value) => {
      setTipo(value);
      clearFeedback('tipo');
    },
    [clearFeedback]
  );

  const handleSerialChange = useCallback(
    (value) => {
      setNumeroSerie(value);
      clearFeedback('numeroSerie');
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

  const handleDescriptionChange = useCallback(
    (value) => {
      setDescripcion(value);
      clearFeedback('descripcion');
    },
    [clearFeedback]
  );

  const submit = useCallback(async () => {
    const { isValid, errors: nextErrors } = validateEquipmentForm({
      tipo,
      numeroSerie,
      laboratorio,
    });

    setErrors(nextErrors);
    setApiError('');
    setSuccessMessage('');

    if (!isValid) {
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createEquipment({
        tipo: tipo.trim(),
        numeroSerie: numeroSerie.trim(),
        laboratorio: laboratorio.trim(),
        descripcion: descripcion.trim(),
      });

      setNumeroSerie('');
      setDescripcion('');
      setSuccessMessage(
        `${created?.tipo || tipo} (${created?.numeroSerie || numeroSerie.trim()}) registrado con éxito.`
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
      setApiError(error?.message || 'No se pudo registrar el periférico.');
    } finally {
      setIsSubmitting(false);
    }
  }, [tipo, numeroSerie, laboratorio, descripcion, logout, onCreated]);

  return {
    tipo,
    numeroSerie,
    laboratorio,
    descripcion,
    labOptions,
    errors,
    apiError,
    successMessage,
    isSubmitting,
    handleTypeChange,
    handleSerialChange,
    handleLabChange,
    handleDescriptionChange,
    submit,
  };
}
