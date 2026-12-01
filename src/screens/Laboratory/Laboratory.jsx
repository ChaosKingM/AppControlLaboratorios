import { useState } from 'react';
import { FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './LaboratoryStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import useLaboratories from '../../hooks/useLaboratories';
import { STATUS_OPTIONS } from '../../utils/laboratory';
import AppHeader from '../../components/common/AppHeader';
import AccessibilityFab from '../../components/common/AccessibilityFab';
import SearchBar from '../../components/common/SearchBar';
import ComputerCard from '../../components/Laboratory/ComputerCard';
import FilterSelectModal from '../../components/Laboratory/FilterSelectModal';
import LaboratoryFiltersHeader from '../../components/Laboratory/LaboratoryFiltersHeader';
import LaboratoryStateView from '../../components/Laboratory/LaboratoryStateView';

export default function LaboratoryScreen() {
  const navigation = useNavigation();
  const { colors, scaleFont } = useAccessibility();
  const {
    gridData,
    labOptions,
    activeAssignment,
    search,
    setSearch,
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

      {/* Cabecera fija con buscador para evitar pérdida de foco al escribir */}
      <View style={topStyles.topBlock}>
        <Text
          style={[
            topStyles.pageTitle,
            { color: colors.text, fontSize: scaleFont(24) },
          ]}
        >
          Laboratorios
        </Text>

        {Boolean(activeAssignment) && (
          <Pressable
            style={({ pressed }) => [
              topStyles.activeBanner,
              { backgroundColor: colors.royal },
              pressed && topStyles.pressed,
            ]}
            onPress={handleGoToMySession}
            accessibilityRole='button'
          >
            <View style={topStyles.activeBannerLeft}>
              <MaterialCommunityIcons
                name='information-outline'
                size={18}
                color={colors.accent}
              />
              <Text
                style={[
                  topStyles.activeBannerText,
                  { color: colors.accent, fontSize: scaleFont(12) },
                ]}
                numberOfLines={1}
              >
                Sesión activa: {activeAssignment.pc}
              </Text>
            </View>
            <Text
              style={[
                topStyles.activeBannerLink,
                { color: colors.accent, fontSize: scaleFont(13) },
              ]}
            >
              Ver →
            </Text>
          </Pressable>
        )}

        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder='Buscar PC por inventario o specs...'
        />
      </View>

      <FlatList
        data={isLoading || loadError ? [] : gridData}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        renderItem={renderItem}
        ListHeaderComponent={
          <LaboratoryFiltersHeader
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
        contentContainerStyle={[styles.listContent, { paddingTop: 10 }]}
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

const topStyles = StyleSheet.create({
  topBlock: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 4,
    gap: 10,
  },
  pageTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 30,
  },
  activeBanner: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  activeBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  activeBannerText: {
    fontFamily: 'JetBrainsMono_500Medium',
    lineHeight: 16,
    flex: 1,
  },
  activeBannerLink: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 18,
  },
  pressed: {
    opacity: 0.85,
  },
});
