import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function BottomSheetModal({
  visible = false,
  onClose,
  dismissOnBackdrop = false,
  variant = 'success',
  iconName,
  title = '',
  pillText = '',
  description = '',
  primaryText = 'Aceptar',
  primaryColor,
  onPrimaryPress,
  showPrimaryArrow = false,
  secondaryText = '',
  onSecondaryPress,
}) {
  const insets = useSafeAreaInsets();
  const { colors, scaleFont } = useAccessibility();

  const variantMap = {
    success: {
      badgeBg: colors.greenFill,
      iconColor: colors.greenDot,
      defaultIcon: 'check-circle-outline',
    },
    danger: {
      badgeBg: colors.rose,
      iconColor: colors.primaryOnSoft,
      defaultIcon: 'alert-circle-outline',
    },
    warning: {
      badgeBg: colors.redFill,
      iconColor: colors.redDot,
      defaultIcon: 'alert-outline',
    },
    info: {
      badgeBg: colors.royal,
      iconColor: colors.accent,
      defaultIcon: 'information-outline',
    },
  };

  const palette = variantMap[variant] || variantMap.success;
  const resolvedIcon = iconName || palette.defaultIcon;
  const resolvedPrimaryBg = primaryColor || colors.primary;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType='slide'
      statusBarTranslucent={true}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable
          style={styles.backdropTouchArea}
          onPress={dismissOnBackdrop ? onClose : undefined}
          accessible={false}
        />

        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              paddingBottom: Math.max(insets.bottom, 24),
            },
          ]}
        >
          <View style={styles.handleWrap}>
            <View style={[styles.handleBar, { backgroundColor: colors.outline }]} />
          </View>

          <View style={[styles.iconBadge, { backgroundColor: palette.badgeBg }]}>
            <MaterialCommunityIcons
              name={resolvedIcon}
              size={24}
              color={palette.iconColor}
            />
          </View>

          <Text style={[styles.title, { color: colors.text, fontSize: scaleFont(20) }]}>
            {title}
          </Text>

          {Boolean(pillText) && (
            <View style={[styles.contextPill, { backgroundColor: colors.redFill }]}>
              <Text
                style={[
                  styles.contextPillText,
                  { color: colors.redText, fontSize: scaleFont(12) },
                ]}
              >
                {pillText}
              </Text>
            </View>
          )}

          {Boolean(description) && (
            <Text style={[styles.description, { color: colors.secondary, fontSize: scaleFont(14) }]}>
              {description}
            </Text>
          )}

          <View style={styles.actionsWrap}>
            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                { backgroundColor: resolvedPrimaryBg },
                pressed && styles.buttonPressed,
              ]}
              onPress={onPrimaryPress}
              accessibilityRole='button'
            >
              <Text style={[styles.primaryButtonText, { fontSize: scaleFont(14) }]}>
                {primaryText}
              </Text>
              {showPrimaryArrow && (
                <MaterialCommunityIcons
                  name='arrow-right'
                  size={18}
                  color='#FFFFFF'
                />
              )}
            </Pressable>

            {Boolean(secondaryText) && (
              <Pressable
                style={({ pressed }) => [
                  styles.secondaryButton,
                  { backgroundColor: colors.disabledFill },
                  pressed && styles.buttonPressed,
                ]}
                onPress={onSecondaryPress || onClose}
                accessibilityRole='button'
              >
                <Text
                  style={[
                    styles.secondaryButtonText,
                    { color: colors.secondary, fontSize: scaleFont(14) },
                  ]}
                >
                  {secondaryText}
                </Text>
              </Pressable>
            )}
          </View>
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
    gap: 14,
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
    paddingBottom: 6,
  },
  handleBar: {
    width: 36,
    height: 4,
    borderRadius: 9999,
    backgroundColor: '#E6E6EC',
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 20,
    lineHeight: 26,
    color: '#16161A',
  },
  contextPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    alignSelf: 'flex-start',
  },
  contextPillText: {
    fontFamily: 'JetBrainsMono_500Medium',
    lineHeight: 16,
  },
  description: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 21,
    color: '#525260',
  },
  actionsWrap: {
    paddingTop: 6,
    gap: 10,
    width: '100%',
  },
  primaryButton: {
    height: 48,
    borderRadius: 9999,
    backgroundColor: '#8A151B',
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
  },
  secondaryButton: {
    height: 44,
    borderRadius: 9999,
    backgroundColor: '#F0F0F4',
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#525260',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
