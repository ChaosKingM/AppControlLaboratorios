import { useState } from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';
import { styles } from './AdminStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import useAdminAssignments from '../../hooks/useAdminAssignments';
import AdminTabLayout from '../../components/Admin/AdminTabLayout';
import SelectField from '../../components/Admin/SelectField';
import AdminAssignmentCard from '../../components/Admin/AdminAssignmentCard';
import SearchBar from '../../components/common/SearchBar';
import FormAlert from '../../components/common/FormAlert';
import BottomSheetModal from '../../components/common/BottomSheetModal';
import FilterSelectModal from '../../components/Laboratory/FilterSelectModal';
import LaboratoryStateView from '../../components/Laboratory/LaboratoryStateView';

export default function AdminAssignmentsScreen() {
  const { colors, scaleFont } = useAccessibility();
  const [showLabPicker, setShowLabPicker] = useState(false);

  const {
    search,
    setSearch,
    selectedLab,
    setSelectedLab,
    labOptions,
    assignments,
    counts,
    lastUpdatedLabel,
    hasActiveFilters,
    isLoading,
    isRefreshing,
    loadError,
    actionError,
    targetAssignment,
    setTargetAssignment,
    isReleasing,
    releasedPcName,
    setReleasedPcName,
    confirmForceRelease,
    clearFilters,
    reload,
    refresh,
  } = useAdminAssignments();

  return (
    <AdminTabLayout>
      <View style={styles.flex}>
        {/* Cabecera fija con buscador para evitar pérdida de foco */}
        <View
          style={[
            styles.sectionHeader,
            { paddingHorizontal: 20, paddingTop: 14, marginBottom: 6 },
          ]}
        >
          <Text
            style={[
              styles.pageTitle,
              { color: colors.text, fontSize: scaleFont(22) },
            ]}
          >
            Asignaciones
          </Text>

          <SearchBar
            value={search}
            onChangeText={setSearch}
            placeholder='Buscar por PC, alumno, matrícula o materia...'
          />

          <SelectField
            label='Laboratorio'
            value={selectedLab || 'Todos'}
            onPress={() => setShowLabPicker(true)}
          />

          <View style={styles.summaryRow}>
            <View style={[styles.summaryPill, { backgroundColor: colors.redFill }]}>
              <Text
                style={[
                  styles.summaryPillText,
                  { color: colors.redText, fontSize: scaleFont(11) },
                ]}
                numberOfLines={1}
              >
                {counts.occupied} Ocupadas
              </Text>
            </View>

            <View style={[styles.summaryPill, { backgroundColor: colors.greenFill }]}>
              <Text
                style={[
                  styles.summaryPillText,
                  { color: colors.greenText, fontSize: scaleFont(11) },
                ]}
                numberOfLines={1}
              >
                {counts.available} Disponibles
              </Text>
            </View>

            <View style={[styles.summaryPill, { backgroundColor: colors.amberFill }]}>
              <Text
                style={[
                  styles.summaryPillText,
                  { color: colors.amberText, fontSize: scaleFont(11) },
                ]}
                numberOfLines={1}
              >
                {counts.maintenance} Mant.
              </Text>
            </View>
          </View>

          <View style={styles.refreshRow}>
            <Text
              style={[
                styles.updatedText,
                { color: colors.secondary, fontSize: scaleFont(12) },
              ]}
            >
              {lastUpdatedLabel} · Automática
            </Text>
          </View>

          <FormAlert message={actionError} type='error' />
        </View>

        <FlatList
          data={isLoading || loadError ? [] : assignments}
          keyExtractor={(item) => String(item.assignmentId)}
          renderItem={({ item }) => (
            <AdminAssignmentCard
              assignment={item}
              onForceRelease={setTargetAssignment}
            />
          )}
          ListEmptyComponent={
            <LaboratoryStateView
              isLoading={isLoading}
              error={loadError}
              hasActiveFilters={hasActiveFilters}
              onRetry={reload}
              onClearFilters={clearFilters}
              loadingTitle='Cargando asignaciones…'
              loadingSubtitle='Consultando las sesiones activas en los laboratorios.'
              emptyTitle='Sin asignaciones activas'
              emptyFilteredDescription='No hay asignaciones que coincidan con la búsqueda o el laboratorio.'
              emptyDefaultDescription='Todas las computadoras se encuentran libres por el momento.'
            />
          }
          contentContainerStyle={[styles.listContent, { paddingTop: 4 }]}
          keyboardShouldPersistTaps='handled'
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={refresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
        />

        <FilterSelectModal
          visible={showLabPicker}
          title='Filtrar por laboratorio'
          options={labOptions}
          selectedValue={selectedLab}
          onSelect={setSelectedLab}
          onClose={() => setShowLabPicker(false)}
        />

        <BottomSheetModal
          visible={Boolean(targetAssignment)}
          onClose={() => setTargetAssignment(null)}
          dismissOnBackdrop={!isReleasing}
          variant='warning'
          iconName='alert-outline'
          title='Liberación forzada · ADMIN'
          pillText={
            targetAssignment
              ? `${targetAssignment.pc} · ${targetAssignment.usuario || 'Estudiante'}`
              : ''
          }
          description='Esta acción finaliza inmediatamente la asignación activa del estudiante.'
          primaryText={isReleasing ? 'Liberando...' : 'Liberar forzosamente'}
          primaryColor={colors.redDot}
          onPrimaryPress={confirmForceRelease}
          secondaryText='Cancelar'
          onSecondaryPress={() => setTargetAssignment(null)}
        />

        <BottomSheetModal
          visible={Boolean(releasedPcName)}
          onClose={() => setReleasedPcName('')}
          dismissOnBackdrop={true}
          variant='success'
          title='Equipo liberado'
          description={`Se liberó forzosamente ${releasedPcName} y la estación volvió a estar disponible.`}
          primaryText='Entendido'
          onPrimaryPress={() => setReleasedPcName('')}
        />
      </View>
    </AdminTabLayout>
  );
}
