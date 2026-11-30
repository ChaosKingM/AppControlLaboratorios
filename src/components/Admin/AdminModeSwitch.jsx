import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function AdminModeSwitch({
  mode = 'register',
  onChangeMode,
  registerLabel = 'Registrar',
  inventoryLabel = 'Inventario',
  inventoryCount = 0,
  disabled = false,
}) {
  const { colors, scaleFont } = useAccessibility();

  const resolvedInventoryLabel =
    inventoryCount > 0 ? `${inventoryLabel} (${inventoryCount})` : inventoryLabel;

  const tabs = [
    { id: 'register', label: registerLabel },
    { id: 'inventory', label: resolvedInventoryLabel },
  ];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.outline,
        },
        disabled && styles.disabled,
      ]}
    >
      {tabs.map((tab) => {
        const isActive = mode === tab.id;
        return (
          <Pressable
            key={tab.id}
            style={({ pressed }) => [
              styles.tab,
              isActive && { backgroundColor: colors.primary },
              pressed && !isActive && !disabled && styles.pressed,
            ]}
            onPress={() => !disabled && onChangeMode?.(tab.id)}
            disabled={disabled}
            accessibilityRole='tab'
            accessibilityState={{ selected: isActive, disabled }}
          >
            <Text
              style={[
                styles.label,
                {
                  color: isActive ? '#FFFFFF' : colors.secondary,
                  fontSize: scaleFont(12),
                },
              ]}
              numberOfLines={1}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
    gap: 4,
    borderRadius: 9999,
    borderWidth: 1,
    width: '100%',
    height: 40,
  },
  tab: {
    flex: 1,
    height: '100%',
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.6,
  },
});
