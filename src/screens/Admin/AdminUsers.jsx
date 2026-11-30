import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './AdminStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import useAdminUsers from '../../hooks/useAdminUsers';
import { USER_FILTER_CHIPS, USER_ROLE_OPTIONS } from '../../utils/admin';
import AdminSectionTabs from '../../components/Admin/AdminSectionTabs';
import AdminUserCard from '../../components/Admin/AdminUserCard';
import UserDetailModal from '../../components/Admin/UserDetailModal';
import FormAlert from '../../components/common/FormAlert';
import BottomSheetModal from '../../components/common/BottomSheetModal';
import FilterSelectModal from '../../components/Laboratory/FilterSelectModal';
import LaboratoryStateView from '../../components/Laboratory/LaboratoryStateView';

export default function AdminUsersScreen({ activeTab, onSelectTab }) {
  const { colors, scaleFont } = useAccessibility();

  const {
    currentUserId,
    users,
    search,
    setSearch,
    activeFilter,
    setActiveFilter,
    draftRoles,
    rolePickerUser,
    setRolePickerUser,
    confirmRoleUser,
    setConfirmRoleUser,
    confirmStatusUser,
    setConfirmStatusUser,
    detailUser,
    isLoadingDetail,
    detailError,
    isLoading,
    isRefreshing,
    isSavingRole,
    isSavingStatus,
    loadError,
    actionError,
    successMessage,
    hasActiveFilters,
    handleSelectDraftRole,
    handleRequestSaveRole,
    confirmRoleChange,
    handleRequestToggleStatus,
    confirmStatusChange,
    openUserDetail,
    closeUserDetail,
    clearFilters,
    reload,
    refresh,
  } = useAdminUsers();

  const roleTransitionDescription =
    confirmRoleUser?.nextRole === 'ADMIN'
      ? 'El usuario pasará de USER a ADMIN y tendrá acceso al panel de soporte técnico.'
      : 'El usuario pasará de ADMIN a USER y dejará de tener acceso al panel de soporte técnico.';

  const isDeactivating = confirmStatusUser?.nextActive === false;
  const statusPillText = confirmStatusUser
    ? `${confirmStatusUser.matricula || '—'} · ${
        isDeactivating ? 'Activo → Inactivo' : 'Inactivo → Activo'
      }`
    : '';
  const statusDescription = isDeactivating
    ? 'El usuario no podrá iniciar sesión ni asignar equipos hasta que un administrador vuelva a activar su cuenta.'
    : 'El usuario podrá iniciar sesión nuevamente y utilizar los equipos del laboratorio.';

  return (
    <View style={styles.flex}>
      {/* Cabecera fija con búsqueda para que el TextInput nunca pierda el foco */}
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
          Usuarios
        </Text>

        <AdminSectionTabs activeTab={activeTab} onSelectTab={onSelectTab} />

        <View
          style={[
            styles.searchBox,
            { backgroundColor: colors.card, borderColor: colors.outline },
          ]}
        >
          <MaterialCommunityIcons name='magnify' size={18} color={colors.secondary} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder='Buscar por nombre o matrícula...'
            placeholderTextColor='#7A7A8C'
            autoCapitalize='none'
            autoCorrect={false}
            style={[
              styles.searchInput,
              { color: colors.text, fontSize: scaleFont(13) },
            ]}
          />
          {Boolean(search) && (
            <Pressable
              onPress={() => setSearch('')}
              accessibilityRole='button'
              accessibilityLabel='Limpiar búsqueda'
            >
              <MaterialCommunityIcons name='close' size={18} color={colors.secondary} />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={styles.quickFiltersScroll}
          contentContainerStyle={styles.quickFiltersRow}
        >
          {USER_FILTER_CHIPS.map((chip) => {
            const isSelected = activeFilter === chip.id;
            return (
              <Pressable
                key={chip.id}
                style={({ pressed }) => [
                  styles.quickChip,
                  isSelected
                    ? { backgroundColor: colors.royal, borderColor: colors.accent }
                    : { backgroundColor: colors.card, borderColor: colors.outline },
                  pressed && styles.pressed,
                ]}
                onPress={() => setActiveFilter(chip.id)}
                accessibilityRole='button'
                accessibilityState={{ selected: isSelected }}
              >
                {isSelected && (
                  <MaterialCommunityIcons name='check' size={13} color={colors.accent} />
                )}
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

        <FormAlert message={actionError} type='error' />
        <FormAlert message={successMessage} type='success' />
      </View>

      <FlatList
        data={isLoading || loadError ? [] : users}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <AdminUserCard
            item={item}
            draftRole={draftRoles[item.id]}
            isSelf={item.id === currentUserId}
            onOpenRolePicker={setRolePickerUser}
            onPressSaveRole={handleRequestSaveRole}
            onPressToggleStatus={handleRequestToggleStatus}
            onPressDetail={openUserDetail}
          />
        )}
        ListEmptyComponent={
          <LaboratoryStateView
            isLoading={isLoading}
            error={loadError}
            hasActiveFilters={hasActiveFilters}
            onRetry={reload}
            onClearFilters={clearFilters}
            loadingTitle='Cargando usuarios…'
            loadingSubtitle='Consultando los usuarios registrados en el equipo.'
            emptyTitle='Sin usuarios'
            emptyFilteredDescription='Ningún usuario coincide con los filtros o la búsqueda actual.'
            emptyDefaultDescription='No hay usuarios registrados para mostrar.'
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
        visible={Boolean(rolePickerUser)}
        title={`Rol para ${rolePickerUser?.nombre || 'usuario'}`}
        options={USER_ROLE_OPTIONS}
        selectedValue={
          rolePickerUser
            ? draftRoles[rolePickerUser.id] || rolePickerUser.rol
            : 'USER'
        }
        onSelect={(nextRole) => {
          if (rolePickerUser) {
            handleSelectDraftRole(rolePickerUser.id, nextRole);
          }
        }}
        onClose={() => setRolePickerUser(null)}
      />

      <BottomSheetModal
        visible={Boolean(confirmRoleUser)}
        onClose={() => setConfirmRoleUser(null)}
        dismissOnBackdrop={!isSavingRole}
        variant='info'
        iconName='shield-account-outline'
        title={`¿Cambiar rol de ${confirmRoleUser?.nombre || 'usuario'}?`}
        description={roleTransitionDescription}
        primaryText={isSavingRole ? 'Guardando...' : 'Confirmar cambio'}
        primaryColor={colors.accent}
        onPrimaryPress={confirmRoleChange}
        secondaryText='Cancelar'
        onSecondaryPress={() => setConfirmRoleUser(null)}
      />

      <BottomSheetModal
        visible={Boolean(confirmStatusUser)}
        onClose={() => setConfirmStatusUser(null)}
        dismissOnBackdrop={!isSavingStatus}
        variant={isDeactivating ? 'warning' : 'success'}
        iconName={isDeactivating ? 'account-off-outline' : 'account-check-outline'}
        title={
          isDeactivating
            ? `¿Desactivar a ${confirmStatusUser?.nombre || 'usuario'}?`
            : `¿Activar a ${confirmStatusUser?.nombre || 'usuario'}?`
        }
        pillText={statusPillText}
        description={statusDescription}
        primaryText={
          isSavingStatus
            ? 'Actualizando...'
            : isDeactivating
              ? 'Desactivar cuenta'
              : 'Activar cuenta'
        }
        primaryColor={isDeactivating ? colors.redDot : colors.greenDot}
        onPrimaryPress={confirmStatusChange}
        secondaryText='Cancelar'
        onSecondaryPress={() => setConfirmStatusUser(null)}
      />

      <UserDetailModal
        visible={Boolean(detailUser)}
        user={detailUser}
        isSelf={detailUser?.id === currentUserId}
        isLoading={isLoadingDetail}
        error={detailError}
        onRequestToggleStatus={handleRequestToggleStatus}
        onClose={closeUserDetail}
      />
    </View>
  );
}
