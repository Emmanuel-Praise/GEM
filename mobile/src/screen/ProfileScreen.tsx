import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorPalette, NAV_HEIGHT, ThemeMode } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { colors, mode, setMode } = useAppTheme();
  const styles = createStyles(colors);
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const chooseTheme = (nextMode: ThemeMode) => setMode(nextMode);

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 12 }]}>
      <View style={styles.cap}>
        <View style={styles.topbar}>
          <Text style={styles.pageTitle}>Profile</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open profile menu"
            onPress={() => setMenuOpen(true)}
            style={styles.menuButton}
          >
            <Ionicons name="ellipsis-horizontal" size={21} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarLetter}>Y</Text>
          </View>
          <Text style={styles.name}>@you</Text>
          <Text style={styles.bio}>Your profile is just getting started.</Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statN}>0</Text>
            <Text style={styles.statL}>Posts</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statN}>0</Text>
            <Text style={styles.statL}>Followers</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statN}>0</Text>
            <Text style={styles.statL}>Following</Text>
          </View>
        </View>

        <View style={styles.profileActions}>
          <Ionicons name="sparkles-outline" size={17} color={colors.accent} />
          <Text style={styles.profileActionText}>Your profile is ready for its first post.</Text>
        </View>
      </View>

      <View style={styles.emptyGrid}>
        <Ionicons name="images-outline" size={25} color={colors.textFaint} />
        <Text style={styles.emptyText}>Your posts will live here</Text>
      </View>

      <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setMenuOpen(false)}>
          <View style={styles.menuSheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Your account</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setMenuOpen(false);
                setSettingsOpen(true);
              }}
              style={styles.menuItem}
            >
              <View style={styles.menuItemIcon}>
                <Ionicons name="settings-outline" size={19} color={colors.text} />
              </View>
              <Text style={styles.menuItemText}>Settings</Text>
              <Ionicons name="chevron-forward" size={17} color={colors.textFaint} />
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      <Modal visible={settingsOpen} transparent animationType="slide" onRequestClose={() => setSettingsOpen(false)}>
        <View style={styles.settingsBackdrop}>
          <View style={[styles.settingsSheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
            <View style={styles.settingsHeader}>
              <Pressable accessibilityRole="button" accessibilityLabel="Back to profile" onPress={() => setSettingsOpen(false)} style={styles.closeButton}>
                <Ionicons name="chevron-back" size={21} color={colors.text} />
              </Pressable>
              <Text style={styles.settingsTitle}>Settings</Text>
              <View style={styles.closeButton} />
            </View>
            <Text style={styles.settingsEyebrow}>PREFERENCES</Text>
            <View style={styles.settingRow}>
              <View style={styles.settingIcon}>
                <Ionicons name="contrast-outline" size={19} color={colors.accent} />
              </View>
              <View style={styles.settingCopy}>
                <Text style={styles.settingTitle}>Theme</Text>
                <Text style={styles.settingDescription}>Choose how GEM looks.</Text>
              </View>
            </View>
            <View style={styles.themeOptions} accessibilityRole="radiogroup" accessibilityLabel="App theme">
              {(['light', 'dark'] as ThemeMode[]).map((themeMode) => {
                const selected = mode === themeMode;
                return (
                  <Pressable
                    key={themeMode}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    onPress={() => chooseTheme(themeMode)}
                    style={[styles.themeOption, selected && styles.themeOptionSelected]}
                  >
                    <Ionicons
                      name={themeMode === 'light' ? 'sunny-outline' : 'moon-outline'}
                      size={19}
                      color={selected ? colors.accent : colors.textMuted}
                    />
                    <Text style={[styles.themeOptionText, selected && styles.themeOptionTextSelected]}>
                      {themeMode === 'light' ? 'Light' : 'Dark'}
                    </Text>
                    {selected && <Ionicons name="checkmark-circle" size={18} color={colors.accent} />}
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingBottom: NAV_HEIGHT + 24,
  },
  header: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  cap: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  topbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },
  pageTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  menuButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    backgroundColor: colors.bgSoft,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.placeholder,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.lineStrong,
  },
  avatarLetter: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '800',
  },
  name: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 6,
  },
  bio: {
    color: colors.textMuted,
    fontSize: 13.5,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgSoft,
    borderRadius: 16,
    paddingVertical: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    marginBottom: 20,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  statN: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  statL: {
    color: colors.textMuted,
    fontSize: 12,
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    height: 28,
    backgroundColor: colors.line,
  },
  emptyGrid: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
    paddingTop: 40,
  },
  emptyText: {
    color: colors.textFaint,
    fontSize: 14,
    fontWeight: '600',
  },
  profileActions: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 13,
    borderRadius: 10,
    backgroundColor: colors.bgSoft,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  profileActionText: { color: colors.textMuted, fontSize: 12 },
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.42)' },
  menuSheet: { backgroundColor: colors.bgSoft, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 28, borderTopLeftRadius: 18, borderTopRightRadius: 18 },
  sheetHandle: { width: 34, height: 4, alignSelf: 'center', borderRadius: 2, backgroundColor: colors.lineStrong, marginBottom: 17 },
  sheetTitle: { color: colors.text, fontSize: 17, fontWeight: '800', marginBottom: 12 },
  menuItem: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 11, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  menuItemIcon: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: colors.placeholder },
  menuItemText: { flex: 1, color: colors.text, fontSize: 14, fontWeight: '600' },
  settingsBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.42)' },
  settingsSheet: { minHeight: 330, backgroundColor: colors.bg, paddingHorizontal: 18, paddingTop: 15, borderTopLeftRadius: 18, borderTopRightRadius: 18 },
  settingsHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 25 },
  closeButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  settingsTitle: { color: colors.text, fontSize: 17, fontWeight: '800' },
  settingsEyebrow: { color: colors.textFaint, fontSize: 10, fontWeight: '800', letterSpacing: 1.1, marginBottom: 13 },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 17 },
  settingIcon: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 19, backgroundColor: colors.accentDim },
  settingCopy: { flex: 1 },
  settingTitle: { color: colors.text, fontSize: 14, fontWeight: '700' },
  settingDescription: { color: colors.textMuted, fontSize: 11, marginTop: 3 },
  themeOptions: { flexDirection: 'row', gap: 10 },
  themeOption: { flex: 1, minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 10, borderRadius: 9, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.bgSoft },
  themeOptionSelected: { borderColor: colors.accent, backgroundColor: colors.accentDim },
  themeOptionText: { color: colors.textMuted, fontSize: 13, fontWeight: '700' },
  themeOptionTextSelected: { color: colors.text },
  });
}
