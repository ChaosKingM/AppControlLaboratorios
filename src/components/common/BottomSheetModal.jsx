import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const VARIANT_CONFIG = {
  success: {
    badgeBg: '#E7F8F0',
    iconColor: '#12B76A',
    defaultIcon: 'check-circle-outline',
  },
  danger: {
    badgeBg: '#FCEBEC',
    iconColor: '#8A151B',
    defaultIcon: 'alert-circle-outline',
  },
  info: {
    badgeBg: '#EBF0FF',
    iconColor: '#3460DB',
    defaultIcon: 'information-outline',
  },
};

export default function BottomSheetModal({
  visible = false,
  onClose,
  dismissOnBackdrop = false,
  variant = 'success',
  iconName,
  title = '',
  description = '',
  primaryText = 'Aceptar',
  onPrimaryPress,
  showPrimaryArrow = false,
  secondaryText = '',
  onSecondaryPress,
}) {
  const insets = useSafeAreaInsets();
  const palette = VARIANT_CONFIG[variant] || VARIANT_CONFIG.success;
  const resolvedIcon = iconName || palette.defaultIcon;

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
            { paddingBottom: Math.max(insets.bottom, 24) },
          ]}
        >
          <View style={styles.handleWrap}>
            <View style={styles.handleBar} />
          </View>

          <View style={[styles.iconBadge, { backgroundColor: palette.badgeBg }]}>
            <MaterialCommunityIcons
              name={resolvedIcon}
              size={24}
              color={palette.iconColor}
            />
          </View>

          <Text style={styles.title}>{title}</Text>

          {Boolean(description) && (
            <Text style={styles.description}>{description}</Text>
          )}

          <View style={styles.actionsWrap}>
            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={onPrimaryPress}
              accessibilityRole='button'
            >
              <Text style={styles.primaryButtonText}>{primaryText}</Text>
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
                  pressed && styles.buttonPressed,
                ]}
                onPress={onSecondaryPress || onClose}
                accessibilityRole='button'
              >
                <Text style={styles.secondaryButtonText}>{secondaryText}</Text>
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
