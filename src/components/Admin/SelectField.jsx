import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function SelectField({
  label = '',
  value = '',
  placeholder = 'Seleccionar...',
  onPress,
  errorText = '',
}) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <View style={styles.container}>
      {Boolean(label) && (
        <Text
          style={[
            styles.label,
            { color: colors.secondary, fontSize: scaleFont(12) },
          ]}
        >
          {label}
        </Text>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.box,
          {
            backgroundColor: colors.surface,
            borderColor: errorText ? colors.redDot : colors.outline,
          },
          pressed && styles.pressed,
        ]}
        onPress={onPress}
        accessibilityRole='button'
        accessibilityLabel={label || placeholder}
      >
        <Text
          style={[
            styles.valueText,
            {
              color: value ? colors.text : '#8E8E9E',
              fontSize: scaleFont(14),
            },
          ]}
          numberOfLines={1}
        >
          {value || placeholder}
        </Text>
        <MaterialCommunityIcons
          name='chevron-down'
          size={20}
          color={colors.secondary}
        />
      </Pressable>

      {Boolean(errorText) && (
        <View style={[styles.errorPill, { backgroundColor: colors.redFill }]}>
          <MaterialCommunityIcons
            name='close-circle-outline'
            size={18}
            color={colors.redDot}
          />
          <Text
            style={[
              styles.errorText,
              { color: colors.redText, fontSize: scaleFont(12) },
            ]}
          >
            {errorText}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 5,
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  box: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  valueText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },
  pressed: {
    opacity: 0.85,
  },
  errorPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 9999,
  },
  errorText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
  },
});
