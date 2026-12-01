import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function AccessibilityModal({ visible = false, onClose }) {
  const insets = useSafeAreaInsets();
  const { theme, textScale, highContrast, colors, scaleFont, updateSettings } =
    useAccessibility();

  const [draftTheme, setDraftTheme] = useState(theme);
  const [draftTextScale, setDraftTextScale] = useState(textScale);
  const [draftHighContrast, setDraftHighContrast] = useState(highContrast);

  useEffect(() => {
    if (visible) {
      setDraftTheme(theme);
      setDraftTextScale(textScale);
      setDraftHighContrast(highContrast);
    }
  }, [visible, theme, textScale, highContrast]);

  const handleApply = async () => {
    await updateSettings({
      theme: draftTheme,
      textScale: draftTextScale,
      highContrast: draftHighContrast,
    });
    onClose?.();
  };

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
              paddingBottom: Math.max(insets.bottom, 24),
            },
          ]}
        >
          <View style={styles.handleWrap}>
            <View style={[styles.handleBar, { backgroundColor: colors.outline }]} />
          </View>

          <Text
            style={[
              styles.title,
              { color: colors.text, fontSize: scaleFont(20) },
            ]}
          >
            Accesibilidad y tema
          </Text>

          <View style={styles.section}>
            <Text
              style={[
                styles.sectionLabel,
                { color: colors.secondary, fontSize: scaleFont(12) },
              ]}
            >
              Tema de la interfaz
            </Text>
            <View style={[styles.segmentTrack, { backgroundColor: colors.track }]}>
              <Pressable
                style={[
                  styles.segmentButton,
                  draftTheme === 'light' && styles.segmentButtonActive,
                ]}
                onPress={() => setDraftTheme('light')}
                accessibilityRole='button'
                accessibilityState={{ selected: draftTheme === 'light' }}
              >
                <Text
                  style={[
                    styles.segmentLabel,
                    {
                      color: draftTheme === 'light' ? '#FFFFFF' : colors.secondary,
                      fontSize: scaleFont(13),
                    },
                  ]}
                >
                  Claro
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.segmentButton,
                  draftTheme === 'dark' && styles.segmentButtonActive,
                ]}
                onPress={() => setDraftTheme('dark')}
                accessibilityRole='button'
                accessibilityState={{ selected: draftTheme === 'dark' }}
              >
                <Text
                  style={[
                    styles.segmentLabel,
                    {
                      color: draftTheme === 'dark' ? '#FFFFFF' : colors.secondary,
                      fontSize: scaleFont(13),
                    },
                  ]}
                >
                  Oscuro
                </Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.section}>
            <Text
              style={[
                styles.sectionLabel,
                { color: colors.secondary, fontSize: scaleFont(12) },
              ]}
            >
              Tamaño de texto
            </Text>
            <View style={[styles.segmentTrack, { backgroundColor: colors.track }]}>
              <Pressable
                style={[
                  styles.segmentButton,
                  draftTextScale === 1 && styles.segmentButtonActive,
                ]}
                onPress={() => setDraftTextScale(1)}
                accessibilityRole='button'
                accessibilityState={{ selected: draftTextScale === 1 }}
              >
                <Text
                  style={[
                    styles.segmentLabel,
                    {
                      color: draftTextScale === 1 ? '#FFFFFF' : colors.secondary,
                      fontSize: scaleFont(13),
                    },
                  ]}
                >
                  Normal (100%)
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.segmentButton,
                  draftTextScale === 1.2 && styles.segmentButtonActive,
                ]}
                onPress={() => setDraftTextScale(1.2)}
                accessibilityRole='button'
                accessibilityState={{ selected: draftTextScale === 1.2 }}
              >
                <Text
                  style={[
                    styles.segmentLabel,
                    {
                      color: draftTextScale === 1.2 ? '#FFFFFF' : colors.secondary,
                      fontSize: scaleFont(13),
                    },
                  ]}
                >
                  Grande (120%)
                </Text>
              </Pressable>
            </View>
          </View>

          <View style={[styles.switchRow, { backgroundColor: colors.surface }]}>
            <Text
              style={[
                styles.switchLabel,
                { color: colors.text, fontSize: scaleFont(13) },
              ]}
            >
              Alto contraste
            </Text>
            <Switch
              value={draftHighContrast}
              onValueChange={setDraftHighContrast}
              trackColor={{ false: '#D1D1DC', true: '#3460DB' }}
              thumbColor='#FFFFFF'
              accessibilityLabel='Activar alto contraste'
            />
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.applyButton,
              pressed && styles.applyButtonPressed,
            ]}
            onPress={handleApply}
            accessibilityRole='button'
          >
            <Text style={[styles.applyButtonText, { fontSize: scaleFont(14) }]}>
              Aplicar ajustes
            </Text>
          </Pressable>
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
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingHorizontal: 24,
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
  },
  title: {
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 26,
  },
  section: {
    width: '100%',
    gap: 6,
  },
  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 17,
  },
  segmentTrack: {
    flexDirection: 'row',
    height: 42,
    padding: 4,
    gap: 4,
    borderRadius: 9999,
    width: '100%',
  },
  segmentButton: {
    flex: 1,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentButtonActive: {
    backgroundColor: '#3460DB',
  },
  segmentLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 18,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    width: '100%',
  },
  switchLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 18,
  },
  applyButton: {
    backgroundColor: '#3460DB',
    height: 46,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  applyButtonPressed: {
    opacity: 0.85,
  },
  applyButtonText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
    color: '#FFFFFF',
  },
});
