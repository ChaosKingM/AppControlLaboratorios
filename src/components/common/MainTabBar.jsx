import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

const TAB_CONFIG = {
  Laboratory: {
    label: 'Laboratorios',
    icon: 'laptop',
  },
  MySession: {
    label: 'Mi sesión',
    icon: 'clock-outline',
  },
  AdminComputers: {
    label: 'Computadoras',
    icon: 'monitor',
  },
  AdminEquipment: {
    label: 'Periféricos',
    icon: 'router-wireless',
  },
  AdminMonitor: {
    label: 'Monitor',
    icon: 'chart-line',
  },
  AdminUsers: {
    label: 'Usuarios',
    icon: 'account-group-outline',
  },
};

export default function MainTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();
  const { colors, scaleFont } = useAccessibility();
  const isCompactBar = state.routes.length >= 4;

  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <View style={[styles.divider, { backgroundColor: colors.divider }]} />
      <View
        style={[
          styles.row,
          {
            paddingHorizontal: isCompactBar ? 8 : 16,
            paddingBottom: Math.max(insets.bottom, 10),
          },
        ]}
      >
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const config = TAB_CONFIG[route.name] || {
            label: descriptors[route.key]?.options?.title || route.name,
            icon: 'circle-outline',
          };

          const handlePress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const handleLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          const tintColor = isFocused ? colors.primaryOnSoft : colors.secondary;

          return (
            <Pressable
              key={route.key}
              style={styles.tab}
              onPress={handlePress}
              onLongPress={handleLongPress}
              accessibilityRole='tab'
              accessibilityState={{ selected: isFocused }}
              accessibilityLabel={config.label}
            >
              <View
                style={[
                  styles.pill,
                  isCompactBar && styles.pillCompact,
                  isFocused && { backgroundColor: colors.rose },
                ]}
              >
                <MaterialCommunityIcons
                  name={config.icon}
                  size={22}
                  color={tintColor}
                />
              </View>
              <Text
                style={[
                  isFocused ? styles.labelActive : styles.labelInactive,
                  {
                    color: tintColor,
                    fontSize: scaleFont(isCompactBar ? 11 : 12),
                  },
                ]}
                numberOfLines={1}
              >
                {config.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  divider: {
    height: 1,
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  pill: {
    width: 64,
    height: 32,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillCompact: {
    width: 56,
  },
  labelActive: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  labelInactive: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 16,
  },
});
