import { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './AdminStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import useRegisterEquipment from '../../hooks/useRegisterEquipment';
import useAdminEquipment from '../../hooks/useAdminEquipment';
import {
  EQUIPMENT_FILTER_CHIPS,
  EQUIPMENT_TYPE_OPTIONS,
} from '../../utils/admin';
import AdminTabLayout from '../../components/Admin/AdminTabLayout';
import AdminModeSwitch from '../../components/Admin/AdminModeSwitch';
import AdminEquipmentCard from '../../components/Admin/AdminEquipmentCard';
import EditEquipmentModal from '../../components/Admin/EditEquipmentModal';
import SelectField from '../../components/Admin/SelectField';
import SearchBar from '../../components/common/SearchBar';
import DefaultTextField from '../../components/common/TextField';
import FormAlert from '../../components/common/FormAlert';
import FilterSelectModal from '../../components/Laboratory/FilterSelectModal';
import LaboratoryStateView from '../../components/Laboratory/LaboratoryStateView';

export default function RegisterEquipmentScreen() {
  const { colors, scaleFont } = useAccessibility();

  const [mode, setMode] = useState('register'); // 'register' | 'inventory'
  const [openPicker, setOpenPicker] = useState(null); // 'type' | 'lab' | 'filterLab' | null

  const inventory = useAdminEquipment();
  const register = useRegisterEquipment({
    externalLabOptions: inventory.labOptions,
    onCreated: () => inventory.refresh(),
  });

  const isBusy = inventory.isLoading || inventory.isRefreshing;
  const isContentBlocked = inventory.isLoading || Boolean(inventory.loadError);

  const handleChangeMode = (nextMode) => {
    if (nextMode === mode || isBusy) return;
    setMode(nextMode);
    inventory.reload();
  };

  const renderHeaderBlock = () => (
    <View style={styles.sectionHeader}>
      <Text
        style={[
          styles.pageTitle,
          { color: colors.text, fontSize: scaleFont(22) },
        ]}
      >
        {mode === 'register' ? 'Registrar periférico' : 'Periféricos'}
      </Text>

      <AdminModeSwitch
        mode={mode}
        onChangeMode={handleChangeMode}
        registerLabel='Registrar'
        inventoryLabel='Inventario'
        inventoryCount={inventory.totalCount}
        disabled={isBusy}
      />
    </View>
  );

  // Bloquea la interacción del contenido hasta que la carga inicial o cambio de pestaña/modo termine bien
  if (isContentBlocked) {
    return (
      <AdminTabLayout>
        <View style={styles.flex}>
          <View style={styles.scrollContent}>
            {renderHeaderBlock()}
            <LaboratoryStateView
              isLoading={inventory.isLoading}
              error={inventory.loadError}
              hasActiveFilters={false}
              onRetry={inventory.reload}
              loadingTitle='Actualizando periféricos…'
              loadingSubtitle='Sincronizando laboratorios e inventario antes de continuar.'
            />
          </View>
        </View>
      </AdminTabLayout>
    );
  }

  if (mode === 'inventory') {
    return (
      <AdminTabLayout>
        <View style={styles.flex}>
          {/* Cabecera fija con buscador para evitar pérdida de foco */}
          <View
            style={[
              styles.sectionHeader,
              { paddingHorizontal: 20, paddingTop: 14, marginBottom: 6 },
            ]}
            pointerEvents={inventory.isRefreshing ? 'none' : 'auto'}
          >
            {renderHeaderBlock()}

            <SearchBar
              value={inventory.search}
              onChangeText={inventory.setSearch}
              placeholder='Buscar por serie, tipo o descripción...'
              editable={!inventory.isRefreshing}
            />

            <SelectField
              label='Filtrar por laboratorio'
              value={inventory.labFilter || 'Todos los laboratorios'}
              onPress={() => setOpenPicker('filterLab')}
            />

            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              style={styles.quickFiltersScroll}
              contentContainerStyle={styles.quickFiltersRow}
            >
              {EQUIPMENT_FILTER_CHIPS.map((chip) => {
                const isSelected = inventory.statusFilter === chip.id;
                return (
                  <Pressable
                    key={chip.id || 'all'}
                    style={({ pressed }) => [
                      styles.quickChip,
                      isSelected
                        ? { backgroundColor: colors.royal, borderColor: colors.accent }
                        : { backgroundColor: colors.card, borderColor: colors.outline },
                      pressed && styles.pressed,
                    ]}
                    onPress={() => inventory.setStatusFilter(chip.id)}
                    accessibilityRole='button'
                    accessibilityState={{ selected: isSelected }}
                  >
                    <Text
                      style={[
                        styles.quickChipText,
                        isSelected && styles.quickChipTextActive,
                        {
                          color: isSelected ? colors.accent : colors.secondary,
                          fontSize: scaleFont(11),
                        },
                      ]}
                    >
                      {chip.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <FormAlert message={inventory.actionError} type='error' />
            <FormAlert message={inventory.successMessage} type='success' />
          </View>

          <FlatList
            data={inventory.equipmentList}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View
                pointerEvents={inventory.isRefreshing ? 'none' : 'auto'}
                style={inventory.isRefreshing ? styles.disabled : null}
              >
                <AdminEquipmentCard
                  item={item}
                  onPressEdit={inventory.setEditingEquipment}
                />
              </View>
            )}
            ListEmptyComponent={
              <LaboratoryStateView
                isLoading={false}
                error=''
                hasActiveFilters={inventory.hasActiveFilters}
                onRetry={inventory.reload}
                onClearFilters={inventory.clearFilters}
                emptyTitle='Sin periféricos'
                emptyFilteredDescription='Ningún periférico coincide con la búsqueda, laboratorio o estatus.'
                emptyDefaultDescription='Aún no hay periféricos registrados. Crea uno en la pestaña Registrar.'
              />
            }
            contentContainerStyle={[styles.listContent, { paddingTop: 4 }]}
            keyboardShouldPersistTaps='handled'
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={inventory.isRefreshing}
                onRefresh={inventory.refresh}
                tintColor={colors.primary}
                colors={[colors.primary]}
              />
            }
          />

          <FilterSelectModal
            visible={openPicker === 'filterLab'}
            title='Filtrar por laboratorio'
            options={inventory.filterLabOptions}
            selectedValue={inventory.labFilter}
            onSelect={inventory.setLabFilter}
            onClose={() => setOpenPicker(null)}
          />

          <EditEquipmentModal
            visible={Boolean(inventory.editingEquipment)}
            equipment={inventory.editingEquipment}
            labOptions={inventory.labOptions}
            isSaving={inventory.isSaving}
            onSave={inventory.handleSaveEquipment}
            onClose={() => inventory.setEditingEquipment(null)}
          />
        </View>
      </AdminTabLayout>
    );
  }

  return (
    <AdminTabLayout>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps='handled'
          showsVerticalScrollIndicator={false}
        >
          {renderHeaderBlock()}

          <View
            pointerEvents={inventory.isRefreshing ? 'none' : 'auto'}
            style={[
              styles.formCard,
              { backgroundColor: colors.card, borderColor: colors.outline },
              inventory.isRefreshing && styles.disabled,
            ]}
          >
            <SelectField
              label='Tipo de equipo *'
              value={register.tipo}
              placeholder='Selecciona el tipo de equipo'
              onPress={() => setOpenPicker('type')}
              errorText={register.errors.tipo || ''}
            />

            <DefaultTextField
              upTitle='Número de serie *'
              placeholder='PROY-2026-001'
              text={register.numeroSerie}
              setText={register.handleSerialChange}
              isError={Boolean(register.errors.numeroSerie)}
              errorText={register.errors.numeroSerie || ''}
              autoCapitalize='characters'
              autoCorrect={false}
              returnKeyType='done'
              style={{
                fontFamily: 'JetBrainsMono_500Medium',
                color: colors.text,
                fontSize: scaleFont(14),
                flex: 1,
              }}
            />

            <SelectField
              label='Laboratorio *'
              value={register.laboratorio}
              placeholder='Selecciona un laboratorio'
              onPress={() => setOpenPicker('lab')}
              errorText={register.errors.laboratorio || ''}
            />

            <DefaultTextField
              upTitle='Descripción'
              placeholder='Ej. Epson PowerLite HDMI · Techo (opcional)'
              text={register.descripcion}
              setText={register.handleDescriptionChange}
              isError={Boolean(register.errors.descripcion)}
              errorText={register.errors.descripcion || ''}
              returnKeyType='done'
              style={{
                fontFamily: 'Inter_400Regular',
                color: colors.text,
                fontSize: scaleFont(14),
                flex: 1,
              }}
            />

            <FormAlert message={register.apiError} type='error' />
            <FormAlert message={register.successMessage} type='success' />

            <Pressable
              style={({ pressed }) => [
                styles.primaryCta,
                { backgroundColor: colors.primary },
                register.isSubmitting && styles.disabled,
                pressed && !register.isSubmitting && styles.pressed,
              ]}
              onPress={register.submit}
              disabled={register.isSubmitting}
              accessibilityRole='button'
              accessibilityState={{ disabled: register.isSubmitting }}
            >
              <MaterialCommunityIcons name='plus' size={18} color='#FFFFFF' />
              <Text style={[styles.primaryCtaText, { fontSize: scaleFont(14) }]}>
                {register.isSubmitting ? 'Registrando...' : 'Registrar periférico'}
              </Text>
            </Pressable>
          </View>

          <View style={[styles.infoBanner, { backgroundColor: colors.royal }]}>
            <MaterialCommunityIcons
              name='router-wireless'
              size={22}
              color={colors.accent}
            />
            <Text
              style={[
                styles.infoBannerText,
                { color: colors.secondary, fontSize: scaleFont(12) },
              ]}
            >
              Asocia proyectores, switches o cables HDMI con su serie para dejarlos disponibles.
            </Text>
          </View>
        </ScrollView>

        <FilterSelectModal
          visible={openPicker === 'type'}
          title='Tipo de equipo'
          options={EQUIPMENT_TYPE_OPTIONS}
          selectedValue={register.tipo}
          onSelect={register.handleTypeChange}
          onClose={() => setOpenPicker(null)}
        />

        <FilterSelectModal
          visible={openPicker === 'lab'}
          title='Seleccionar laboratorio'
          options={register.labOptions}
          selectedValue={register.laboratorio}
          onSelect={register.handleLabChange}
          onClose={() => setOpenPicker(null)}
        />
      </KeyboardAvoidingView>
    </AdminTabLayout>
  );
}
