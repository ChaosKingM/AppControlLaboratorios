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
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './AdminStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import useRegisterComputer from '../../hooks/useRegisterComputer';
import useAdminComputers from '../../hooks/useAdminComputers';
import {
  COMPUTER_INVENTORY_FILTERS,
  COMPUTER_PERIPHERAL_OPTIONS,
} from '../../utils/admin';
import AdminTabLayout from '../../components/Admin/AdminTabLayout';
import AdminModeSwitch from '../../components/Admin/AdminModeSwitch';
import AdminComputerCard from '../../components/Admin/AdminComputerCard';
import EditComputerModal from '../../components/Admin/EditComputerModal';
import SelectField from '../../components/Admin/SelectField';
import SearchBar from '../../components/common/SearchBar';
import DefaultTextField from '../../components/common/TextField';
import FormAlert from '../../components/common/FormAlert';
import FilterSelectModal from '../../components/Laboratory/FilterSelectModal';
import LaboratoryStateView from '../../components/Laboratory/LaboratoryStateView';

export default function RegisterComputerScreen() {
  const navigation = useNavigation();
  const { colors, scaleFont } = useAccessibility();

  const [mode, setMode] = useState('register'); // 'register' | 'inventory'
  const [showLabPicker, setShowLabPicker] = useState(false);

  const inventory = useAdminComputers();
  const register = useRegisterComputer({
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
        {mode === 'register' ? 'Registrar computadora' : 'Computadoras'}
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
              loadingTitle='Actualizando computadoras…'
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
              placeholder='Buscar PC por inventario, lab o specs...'
              editable={!inventory.isRefreshing}
            />

            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              style={styles.quickFiltersScroll}
              contentContainerStyle={styles.quickFiltersRow}
            >
              {COMPUTER_INVENTORY_FILTERS.map((chip) => {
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
            data={inventory.computers}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View
                pointerEvents={inventory.isRefreshing ? 'none' : 'auto'}
                style={inventory.isRefreshing ? styles.disabled : null}
              >
                <AdminComputerCard
                  item={item}
                  isToggling={inventory.togglingId === item.id}
                  onPressEdit={inventory.setEditingComputer}
                  onPressToggleStatus={inventory.handleQuickToggleStatus}
                  onPressDetail={(pc) =>
                    navigation.navigate('ComputerDetail', {
                      computer: pc,
                      backLabel: 'Computadoras',
                    })
                  }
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
                emptyTitle='Sin computadoras'
                emptyFilteredDescription='No hay equipos que coincidan con la búsqueda o estatus.'
                emptyDefaultDescription='Aún no hay computadoras registradas en el laboratorio.'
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

          <EditComputerModal
            visible={Boolean(inventory.editingComputer)}
            computer={inventory.editingComputer}
            labOptions={inventory.labOptions}
            isSaving={inventory.isSaving}
            onSave={inventory.handleSaveComputer}
            onClose={() => inventory.setEditingComputer(null)}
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
            <DefaultTextField
              upTitle='Número de inventario *'
              placeholder='UTR-PC-09'
              text={register.numeroInventario}
              setText={register.handleInventoryChange}
              isError={Boolean(register.errors.numeroInventario)}
              errorText={register.errors.numeroInventario || ''}
              autoCapitalize='characters'
              autoCorrect={false}
              returnKeyType='next'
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
              onPress={() => setShowLabPicker(true)}
              errorText={register.errors.laboratorio || ''}
            />

            <DefaultTextField
              upTitle='Especificaciones técnicas *'
              placeholder='Core i7 · 16 GB RAM'
              text={register.especificaciones}
              setText={register.handleSpecsChange}
              isError={Boolean(register.errors.especificaciones)}
              errorText={register.errors.especificaciones || ''}
              returnKeyType='done'
              style={{
                fontFamily: 'JetBrainsMono_500Medium',
                color: colors.text,
                fontSize: scaleFont(14),
                flex: 1,
              }}
            />

            <Text
              style={[
                styles.fieldLabel,
                { color: colors.secondary, fontSize: scaleFont(12) },
              ]}
            >
              Periféricos incluidos
            </Text>

            <View style={styles.chipsWrap}>
              {COMPUTER_PERIPHERAL_OPTIONS.map((item) => {
                const isSelected = register.perifericos.includes(item);
                return (
                  <Pressable
                    key={item}
                    style={({ pressed }) => [
                      styles.peripheralChip,
                      isSelected
                        ? {
                            backgroundColor: colors.royal,
                            borderColor: colors.accent,
                          }
                        : {
                            backgroundColor: colors.surface,
                            borderColor: colors.outline,
                          },
                      pressed && styles.pressed,
                    ]}
                    onPress={() => register.togglePeripheral(item)}
                    accessibilityRole='checkbox'
                    accessibilityState={{ checked: isSelected }}
                  >
                    {isSelected && (
                      <MaterialCommunityIcons
                        name='check'
                        size={15}
                        color={colors.accent}
                      />
                    )}
                    <Text
                      style={[
                        styles.peripheralChipLabel,
                        {
                          color: isSelected ? colors.accent : colors.secondary,
                          fontSize: scaleFont(12),
                        },
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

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
                {register.isSubmitting ? 'Registrando...' : 'Registrar computadora'}
              </Text>
            </Pressable>
          </View>
        </ScrollView>

        <FilterSelectModal
          visible={showLabPicker}
          title='Seleccionar laboratorio'
          options={register.labOptions}
          selectedValue={register.laboratorio}
          onSelect={register.handleLabChange}
          onClose={() => setShowLabPicker(false)}
        />
      </KeyboardAvoidingView>
    </AdminTabLayout>
  );
}
