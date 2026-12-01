import { useState } from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './ComputerDetailStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import useComputerDetail from '../../hooks/useComputerDetail';
import { getPeripheralsList } from '../../utils/laboratory';
import AssignHeaderBar from '../../components/AssignEquipment/AssignHeaderBar';
import AccessibilityFab from '../../components/common/AccessibilityFab';
import FormAlert from '../../components/common/FormAlert';
import EditComputerModal from '../../components/Admin/EditComputerModal';
import LaboratoryStateView from '../../components/Laboratory/LaboratoryStateView';

export default function ComputerDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const initialComputer = route.params?.computer || null;
  const backLabel = route.params?.backLabel || 'Laboratorios';
  const { colors, scaleFont } = useAccessibility();

  const [showEditModal, setShowEditModal] = useState(false);

  const {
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
  } = useComputerDetail(initialComputer);

  const statusMap = {
    DISPONIBLE: {
      label: 'DISPONIBLE',
      bg: colors.greenFill,
      dot: colors.greenDot,
      text: colors.greenText,
    },
    OCUPADA: {
      label: 'OCUPADA',
      bg: colors.redFill,
      dot: colors.redDot,
      text: colors.redText,
    },
    MANTENIMIENTO: {
      label: 'MANTENIMIENTO',
      bg: colors.amberFill,
      dot: colors.amberDot,
      text: colors.amberText,
    },
  };

  const statusInfo = statusMap[computer?.estatus] || statusMap.MANTENIMIENTO;
  const isAvailable = computer?.estatus === 'DISPONIBLE';
  const isOccupied = computer?.estatus === 'OCUPADA';
  const isMaintenance = computer?.estatus === 'MANTENIMIENTO';
  const peripherals = getPeripheralsList(computer?.perifericosIncluidos);
  const hasFaultReport = Boolean(computer?.ultimoReporteFalla?.trim());

  const handleSaveEdits = async (_computerId, payload) => {
    const result = await saveComputerEdits(payload);
    if (result?.ok) {
      setShowEditModal(false);
    }
    return result;
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas }]}>
      <AssignHeaderBar label={backLabel} onBack={() => navigation.goBack()} />

      {!computer ? (
        <LaboratoryStateView
          isLoading={isLoading}
          error={loadError || 'No se encontró la información del equipo.'}
          onRetry={reload}
          loadingTitle='Cargando equipo…'
          loadingSubtitle='Consultando detalles de la estación.'
        />
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={refresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
        >
          <Text
            style={[styles.pageTitle, { color: colors.text, fontSize: scaleFont(22) }]}
          >
            Detalle de equipo
          </Text>

          <FormAlert message={loadError} type='error' />
          <FormAlert message={actionError} type='error' />
          <FormAlert message={successMessage} type='success' />

          {/* Tarjeta principal de estación */}
          <View
            style={[
              styles.heroCard,
              { backgroundColor: colors.card, borderColor: colors.outline },
            ]}
          >
            <View style={styles.heroTopRow}>
              <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
                <View style={[styles.statusDot, { backgroundColor: statusInfo.dot }]} />
                <Text
                  style={[
                    styles.statusText,
                    { color: statusInfo.text, fontSize: scaleFont(11) },
                  ]}
                >
                  {statusInfo.label}
                </Text>
              </View>

              <Text
                style={[
                  styles.labText,
                  { color: colors.secondary, fontSize: scaleFont(12) },
                ]}
              >
                {computer.laboratorio}
              </Text>
            </View>

            <Text
              style={[styles.codeText, { color: colors.text, fontSize: scaleFont(22) }]}
            >
              {computer.numeroInventario}
            </Text>

            <Text
              style={[
                styles.specsText,
                { color: colors.secondary, fontSize: scaleFont(13) },
              ]}
            >
              {computer.especificaciones || 'Sin especificaciones registradas'}
            </Text>

            <View style={styles.peripheralsWrap}>
              {peripherals.map((item) => (
                <View
                  key={item}
                  style={[styles.peripheralPill, { backgroundColor: colors.royal }]}
                >
                  <Text
                    style={[
                      styles.peripheralText,
                      { color: colors.accent, fontSize: scaleFont(11) },
                    ]}
                  >
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Tarjeta de último reporte de falla */}
          <View
            style={[
              styles.faultCard,
              hasFaultReport
                ? { backgroundColor: colors.amberFill, borderColor: colors.amberDot }
                : { backgroundColor: colors.card, borderColor: colors.outline },
            ]}
          >
            <View style={styles.faultHeader}>
              <MaterialCommunityIcons
                name={hasFaultReport ? 'alert-outline' : 'check-circle-outline'}
                size={16}
                color={hasFaultReport ? colors.amberText : colors.greenText}
              />
              <Text
                style={[
                  styles.faultTitle,
                  {
                    color: hasFaultReport ? colors.amberText : colors.greenText,
                    fontSize: scaleFont(12),
                  },
                ]}
              >
                Último reporte de falla
              </Text>
            </View>

            <Text
              style={[
                styles.faultBody,
                {
                  color: hasFaultReport ? colors.text : colors.secondary,
                  fontSize: scaleFont(12),
                },
              ]}
            >
              {hasFaultReport
                ? computer.ultimoReporteFalla
                : 'Sin fallas reportadas recientemente. Equipo sin incidencias registradas.'}
            </Text>
          </View>

          {/* CTA de asignación (solo usuario normal cuando está disponible) */}
          {!isAdmin && isAvailable && (
            <Pressable
              style={({ pressed }) => [
                styles.primaryCta,
                { backgroundColor: colors.primary },
                pressed && styles.pressed,
              ]}
              onPress={() => navigation.navigate('AssignEquipment', { computer })}
              accessibilityRole='button'
            >
              <MaterialCommunityIcons name='monitor' size={18} color='#FFFFFF' />
              <Text style={[styles.primaryCtaText, { fontSize: scaleFont(14) }]}>
                Asignar este equipo
              </Text>
            </Pressable>
          )}

          {/* Panel de gestión rápida para ADMIN */}
          {isAdmin && (
            <View
              style={[
                styles.adminCard,
                { backgroundColor: colors.card, borderColor: colors.outline },
              ]}
            >
              <View style={styles.adminHeader}>
                <View style={[styles.adminBadge, { backgroundColor: colors.rose }]}>
                  <Text
                    style={[
                      styles.adminBadgeText,
                      { color: colors.primaryOnSoft, fontSize: scaleFont(10) },
                    ]}
                  >
                    ADMIN
                  </Text>
                </View>
                <Text
                  style={[
                    styles.adminTitle,
                    { color: colors.text, fontSize: scaleFont(13) },
                  ]}
                >
                  Gestión del equipo
                </Text>
              </View>

              <Text
                style={[
                  styles.adminDesc,
                  { color: colors.secondary, fontSize: scaleFont(12) },
                ]}
              >
                Edita laboratorio, especificaciones, periféricos o alterna entre Disponible y Mantenimiento.
              </Text>

              <Pressable
                style={({ pressed }) => [
                  styles.adminActionBtn,
                  {
                    backgroundColor: colors.royal,
                    borderColor: colors.accent,
                  },
                  pressed && styles.pressed,
                ]}
                onPress={() => setShowEditModal(true)}
                accessibilityRole='button'
              >
                <MaterialCommunityIcons
                  name='pencil-outline'
                  size={17}
                  color={colors.accent}
                />
                <Text
                  style={[
                    styles.adminActionText,
                    { color: colors.accent, fontSize: scaleFont(13) },
                  ]}
                >
                  Editar computadora
                </Text>
              </Pressable>

              {isOccupied ? (
                <View
                  style={[
                    styles.adminActionBtn,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.outline,
                    },
                  ]}
                >
                  <MaterialCommunityIcons
                    name='account-clock-outline'
                    size={17}
                    color={colors.disabledText}
                  />
                  <Text
                    style={[
                      styles.adminActionText,
                      { color: colors.disabledText, fontSize: scaleFont(13) },
                    ]}
                  >
                    En sesión activa (libera desde Monitor)
                  </Text>
                </View>
              ) : (
                <Pressable
                  style={({ pressed }) => [
                    styles.adminActionBtn,
                    isMaintenance
                      ? {
                          backgroundColor: colors.greenFill,
                          borderColor: colors.greenText,
                        }
                      : {
                          backgroundColor: colors.amberFill,
                          borderColor: colors.amberText,
                        },
                    isUpdating && styles.disabled,
                    pressed && !isUpdating && styles.pressed,
                  ]}
                  onPress={toggleMaintenanceStatus}
                  disabled={isUpdating}
                  accessibilityRole='button'
                >
                  <MaterialCommunityIcons
                    name={isMaintenance ? 'check-circle-outline' : 'wrench-outline'}
                    size={17}
                    color={isMaintenance ? colors.greenText : colors.amberText}
                  />
                  <Text
                    style={[
                      styles.adminActionText,
                      {
                        color: isMaintenance ? colors.greenText : colors.amberText,
                        fontSize: scaleFont(13),
                      },
                    ]}
                  >
                    {isUpdating
                      ? 'Actualizando...'
                      : isMaintenance
                        ? 'Marcar como disponible'
                        : 'Pasar a mantenimiento'}
                  </Text>
                </Pressable>
              )}
            </View>
          )}
        </ScrollView>
      )}

      <AccessibilityFab />

      <EditComputerModal
        visible={showEditModal}
        computer={computer}
        labOptions={labOptions}
        isSaving={isUpdating}
        onSave={handleSaveEdits}
        onClose={() => setShowEditModal(false)}
      />
    </View>
  );
}
