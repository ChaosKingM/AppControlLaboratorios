import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function FilterSelectModal({
  visible = false,
  title = 'Seleccionar',
  options = [],
  selectedValue = '',
  onSelect,
  onClose,
}) {
  const insets = useSafeAreaInsets();
  const { colors, scaleFont } = useAccessibility();

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType='slide'
      statusBarTranslucent={true}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropTouchArea} onPress={onClose} accessible={false} />

        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              paddingBottom: Math.max(insets.bottom, 20),
            },
          ]}
        >
          <View style={styles.handleWrap}>
            <View style={[styles.handleBar, { backgroundColor: colors.outline }]} />
          </View>

          <Text style={[styles.title, { color: colors.text, fontSize: scaleFont(18) }]}>
            {title}
          </Text>

          <ScrollView
            style={styles.optionsList}
            contentContainerStyle={styles.optionsContent}
            showsVerticalScrollIndicator={false}
          >
            {options.map((option) => {
              const isSelected = option.value === selectedValue;

              return (
                <Pressable
                  key={option.value || '__all__'}
                  style={({ pressed }) => [
                    styles.optionRow,
                    {
                      backgroundColor: isSelected ? colors.rose : colors.card,
                      borderColor: isSelected ? colors.primaryOnSoft : colors.outline,
                    },
                    pressed && styles.optionRowPressed,
                  ]}
                  onPress={() => {
                    onSelect?.(option.value);
                    onClose?.();
                  }}
                  accessibilityRole='button'
                  accessibilityState={{ selected: isSelected }}
                >
                  <View style={styles.optionLeft}>
                    {Boolean(option.dotColor) && (
                      <View style={[styles.optionDot, { backgroundColor: option.dotColor }]} />
                    )}
                    <Text
                      style={[
                        styles.optionLabel,
                        {
                          color: isSelected ? colors.primaryOnSoft : colors.text,
                          fontSize: scaleFont(14),
                        },
                        isSelected && styles.optionLabelSelected,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </View>

                  {isSelected && (
                    <MaterialCommunityIcons
                      name='check'
                      size={20}
                      color={colors.primaryOnSoft}
                    />
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(22, 22, 26, 0.45)',
  },
  backdropTouchArea: {
    flex: 1,
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingHorizontal: 24,
    maxHeight: '65%',
    gap: 12,
    shadowColor: '#16161A',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 16,
  },
  handleWrap: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 4,
  },
  handleBar: {
    width: 36,
    height: 4,
    borderRadius: 9999,
    backgroundColor: '#E6E6EC',
  },
  title: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 18,
    lineHeight: 24,
    color: '#16161A',
  },
  optionsList: {
    width: '100%',
  },
  optionsContent: {
    gap: 8,
    paddingBottom: 8,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6E6EC',
    backgroundColor: '#FFFFFF',
  },
  optionRowSelected: {
    borderColor: '#8A151B',
    backgroundColor: '#FCEBEC',
  },
  optionRowPressed: {
    opacity: 0.85,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  optionDot: {
    width: 8,
    height: 8,
    borderRadius: 9999,
  },
  optionLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#16161A',
  },
  optionLabelSelected: {
    fontFamily: 'Inter_600SemiBold',
    color: '#8A151B',
  },
});
