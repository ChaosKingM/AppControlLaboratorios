import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useAccessibility } from '../../context/AccessibilityContext';
import { ADMIN_TABS } from '../../utils/admin';

export default function AdminSectionTabs({ activeTab, onSelectTab }) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <ScrollView
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.row}
    >
      {ADMIN_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <Pressable
            key={tab.id}
            style={({ pressed }) => [
              styles.pill,
              { backgroundColor: isActive ? colors.primary : colors.track },
              pressed && styles.pressed,
            ]}
            onPress={() => onSelectTab?.(tab.id)}
            accessibilityRole='tab'
            accessibilityState={{ selected: isActive }}
          >
            <Text
              style={[
                styles.label,
                {
                  color: isActive ? '#FFFFFF' : colors.secondary,
                  fontSize: scaleFont(12),
                },
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  pressed: {
    opacity: 0.85,
  },
});
