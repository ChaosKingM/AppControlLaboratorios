import { useState } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './LaboratoryStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import useLaboratories from '../../hooks/useLaboratories';
import { STATUS_OPTIONS } from '../../utils/laboratory';
import AppHeader from '../../components/common/AppHeader';
import AccessibilityFab from '../../components/common/AccessibilityFab';
import ComputerCard from '../../components/Laboratory/ComputerCard';
import FilterSelectModal from '../../components/Laboratory/FilterSelectModal';
import LaboratoryFiltersHeader from '../../components/Laboratory/LaboratoryFiltersHeader';
import LaboratoryStateView from '../../components/Laboratory/LaboratoryStateView';

export default function LaboratoryScreen() {
  const navigation = useNavigation();
  const { colors } = useAccessibility();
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

  const handleSelectComputer = (computer) => {
    navigation.navigate('AssignEquipment', { computer });
  };

  const handleOpenComputerDetail = (computer) => {
    navigation.navigate('ComputerDetail', { computer });
  };

  const handleGoToMySession = () => {
    navigation.navigate('MySession');
  };

  const renderItem = ({ item }) => {
    if (item.isSpacer) {
      return <View style={styles.gridSpacer} />;
    }

    return (
      <ComputerCard
        computer={item}
        onSelect={handleSelectComputer}
        onPressDetail={handleOpenComputerDetail}
      />
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas }]}>
      <AppHeader />

      <FlatList
        data={isLoading || loadError ? [] : gridData}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        renderItem={renderItem}
        ListHeaderComponent={
          <LaboratoryFiltersHeader
            activeAssignment={activeAssignment}
            onPressActiveSession={handleGoToMySession}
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
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      />

      <AccessibilityFab />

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
    </View>
  );
}
