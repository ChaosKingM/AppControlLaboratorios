import { useState } from 'react';
import { FlatList, Pressable, RefreshControl, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './LaboratoryStyles';
import useLaboratories from '../../hooks/useLaboratories';
import { STATUS_OPTIONS } from '../../utils/laboratory';
import AppHeader from '../../components/common/AppHeader';
import BottomSheetModal from '../../components/common/BottomSheetModal';
import ComputerCard from '../../components/Laboratory/ComputerCard';
import FilterSelectModal from '../../components/Laboratory/FilterSelectModal';
import LaboratoryFiltersHeader from '../../components/Laboratory/LaboratoryFiltersHeader';
import LaboratoryStateView from '../../components/Laboratory/LaboratoryStateView';

export default function LaboratoryScreen() {
  const insets = useSafeAreaInsets();
  const {
    gridData,
    labOptions,
    activeAssignment,
    selectedLab,
    setSelectedLab,
    selectedStatus,
    setSelectedStatus,
    selectedStatusLabel,
    hasActiveFilters,
    isLoading,
    isRefreshing,
    loadError,
    clearFilters,
    toggleLegendStatus,
    reload,
    refresh,
  } = useLaboratories();

  const [openPicker, setOpenPicker] = useState(null); // 'lab' | 'status' | null
  const [showSessionModal, setShowSessionModal] = useState(false);

  const handleSelectComputer = () => {
    // TODO: Navegar a la pantalla de detalle/asignación individual de la computadora.
  };

  const renderItem = ({ item }) => {
    if (item.isSpacer) {
      return <View style={styles.gridSpacer} />;
    }

    return <ComputerCard computer={item} onSelect={handleSelectComputer} />;
  };

  return (
    <View style={styles.screen}>
      <AppHeader />

      <FlatList
        data={isLoading || loadError ? [] : gridData}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        renderItem={renderItem}
        ListHeaderComponent={
          <LaboratoryFiltersHeader
            activeAssignment={activeAssignment}
            onPressActiveSession={() => setShowSessionModal(true)}
            selectedLab={selectedLab}
            selectedStatus={selectedStatus}
            selectedStatusLabel={selectedStatusLabel}
            onOpenLabPicker={() => setOpenPicker('lab')}
            onOpenStatusPicker={() => setOpenPicker('status')}
            onToggleLegendStatus={toggleLegendStatus}
          />
        }
        ListEmptyComponent={
          <LaboratoryStateView
            isLoading={isLoading}
            error={loadError}
            hasActiveFilters={hasActiveFilters}
            onRetry={reload}
            onClearFilters={clearFilters}
          />
        }
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor='#8A151B'
            colors={['#8A151B']}
          />
        }
      />

      {/* Navegación inferior temporal (se reemplazará por BottomTabNavigator en BrowserRoutes.jsx al crear Mi sesión) */}
      <View style={styles.bottomNav}>
        <View style={styles.divider} />
        <View
          style={[
            styles.bottomNavRow,
            { paddingBottom: Math.max(insets.bottom, 10) },
          ]}
        >
          <Pressable
            style={styles.navTab}
            onPress={refresh}
            accessibilityRole='tab'
            accessibilityState={{ selected: true }}
          >
            <View style={[styles.navPill, styles.navPillActive]}>
              <MaterialCommunityIcons name='laptop' size={22} color='#8A151B' />
            </View>
            <Text style={styles.navLabelActive}>Laboratorios</Text>
          </Pressable>

          <Pressable
            style={styles.navTab}
            onPress={() => setShowSessionModal(true)}
            accessibilityRole='tab'
            accessibilityState={{ selected: false }}
          >
            <View style={styles.navPill}>
              <MaterialCommunityIcons
                name='clock-outline'
                size={22}
                color='#525260'
              />
            </View>
            <Text style={styles.navLabelInactive}>Mi sesión</Text>
          </Pressable>
        </View>
      </View>

      <FilterSelectModal
        visible={openPicker === 'lab'}
        title='Seleccionar laboratorio'
        options={labOptions}
        selectedValue={selectedLab}
        onSelect={setSelectedLab}
        onClose={() => setOpenPicker(null)}
      />

      <FilterSelectModal
        visible={openPicker === 'status'}
        title='Filtrar por estatus'
        options={STATUS_OPTIONS}
        selectedValue={selectedStatus}
        onSelect={setSelectedStatus}
        onClose={() => setOpenPicker(null)}
      />

      <BottomSheetModal
        visible={showSessionModal}
        onClose={() => setShowSessionModal(false)}
        dismissOnBackdrop={true}
        variant='info'
        iconName={activeAssignment ? 'laptop' : 'clock-outline'}
        title={
          activeAssignment
            ? `Sesión activa: ${activeAssignment.pc}`
            : 'Sin sesión activa'
        }
        description={
          activeAssignment
            ? `Laboratorio: ${activeAssignment.laboratorio}\nMateria: ${activeAssignment.materia}\nDuración estimada: ${activeAssignment.horasUso} h`
            : 'No tienes una computadora asignada. Elige una estación disponible para comenzar.'
        }
        primaryText='Entendido'
        onPrimaryPress={() => setShowSessionModal(false)}
      />
    </View>
  );
}
