import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { ComponentProps } from 'react';
import { ColorPalette, NAV_HEIGHT, ThemeMode } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';
import { useToast } from '../utils/Toast';
import { fmtCount } from '../utils/format';
import { shareText } from '../utils/share';

type IconName = ComponentProps<typeof Ionicons>['name'];
type TabKey = 'posts' | 'saved' | 'likes';
type TabTarget = 'Create' | 'Discover';

type TabConfig = {
  key: TabKey;
  label: string;
  icons: [IconName, IconName];
  emptyIcon: IconName;
  title: string;
  body: string;
  cta?: { label: string; icon: IconName; target: TabTarget };
};

const TABS: TabConfig[] = [
  {
    key: 'posts',
    label: 'Posts',
    icons: ['grid', 'grid-outline'],
    emptyIcon: 'images-outline',
    title: 'No posts yet',
    body: 'Share your first gem and it will show up here.',
    cta: { label: 'Create a post', icon: 'add', target: 'Create' },
  },
  {
    key: 'saved',
    label: 'Saved',
    icons: ['bookmark', 'bookmark-outline'],
    emptyIcon: 'bookmark-outline',
    title: 'Nothing saved yet',
    body: 'Tap Save on a post to keep it in your collection.',
    cta: { label: 'Explore the feed', icon: 'compass-outline', target: 'Discover' },
  },
  {
    key: 'likes',
    label: 'Likes',
    icons: ['heart', 'heart-outline'],
    emptyIcon: 'heart-outline',
    title: 'No likes yet',
    body: 'Gems you like will be collected here.',
    cta: { label: 'Find something to like', icon: 'compass-outline', target: 'Discover' },
  },
];

const STATS = [
  { key: 'posts', label: 'Posts', value: 0 },
  { key: 'followers', label: 'Followers', value: 0 },
  { key: 'following', label: 'Following', value: 0 },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { colors, mode, setMode } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { toast } = useToast();
  const navigation = useNavigation() as unknown as { navigate: (name: TabTarget) => void };
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tab, setTab] = useState<TabKey>('posts');

  const activeTab = TABS.find((item) => item.key === tab) ?? TABS[0];
  const activeCta = activeTab.cta;
  const bannerColors: [string, string, string] =
    mode === 'dark'
      ? ['#2a1118', '#170d14', colors.bgSoft]
      : ['#ffe0e4', '#fbe9ec', colors.bgSoft];

  const onShareProfile = async () => {
    try {
      const result = await shareText('Follow @you on GEM — the feed for live moments and short gems.');
      if (result === 'copied') toast('Profile link copied');
      else if (result === 'unavailable') toast('Sharing is not available here');
    } catch {
      toast('Could not share your profile');
    }
  };

  return (
    <View style={styles.wrap}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 8, paddingBottom: NAV_HEIGHT + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topbar}>
          <Text style={styles.pageTitle}>Profile</Text>
          <View style={styles.topbarActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Share profile"
              onPress={onShareProfile}
              style={styles.iconButton}
              hitSlop={4}
            >
              <Ionicons name="share-outline" size={19} color={colors.text} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open profile menu"
              onPress={() => setMenuOpen(true)}
              style={styles.iconButton}
              hitSlop={4}
            >
              <Ionicons name="ellipsis-horizontal" size={20} color={colors.text} />
            </Pressable>
          </View>
        </View>

        <View style={styles.hero}>
          <LinearGradient
            colors={bannerColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.banner}
          >
            <Ionicons
              name="diamond-outline"
              size={132}
              color={mode === 'dark' ? '#ff6b7d' : '#e2556a'}
              style={styles.bannerGem}
            />
          </LinearGradient>

          <View style={styles.avatarRow}>
            <View style={styles.avatarRing}>
              <View style={styles.avatar}>
                <Text style={styles.avatarLetter}>Y</Text>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Edit profile"
              onPress={() => toast('Profile editing is coming soon')}
              style={styles.editButton}
            >
              <Ionicons name="create-outline" size={15} color={colors.text} />
              <Text style={styles.editButtonText}>Edit profile</Text>
            </Pressable>
          </View>

          <View style={styles.identity}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>@you</Text>
              <Ionicons name="checkmark-circle" size={17} color={colors.accent} />
            </View>
            <Text style={styles.bio}>Your profile is just getting started.</Text>
            <View style={styles.metaRow}>
              <Ionicons name="sparkles-outline" size={13} color={colors.textFaint} />
              <Text style={styles.metaText}>GEM member</Text>
              <View style={styles.metaDot} />
              <Text style={styles.metaText}>Joined {new Date().getFullYear()}</Text>
            </View>
          </View>
        </View>

        <View style={styles.stats}>
          {STATS.map((stat) => (
            <View key={stat.key} style={styles.statCard}>
              <Text style={styles.statValue}>{fmtCount(stat.value)}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.tabs}>
          {TABS.map((item) => {
            const selected = item.key === tab;
            return (
              <Pressable
                key={item.key}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                accessibilityLabel={item.label}
                onPress={() => setTab(item.key)}
                style={[styles.tab, selected && styles.tabActive]}
              >
                <Ionicons
                  name={item.icons[selected ? 0 : 1]}
                  size={16}
                  color={selected ? colors.accent : colors.textMuted}
                />
                <Text style={[styles.tabLabel, selected && styles.tabLabelActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.panel}>
          <View style={styles.emptyIconWrap}>
            <Ionicons name={activeTab.emptyIcon} size={26} color={colors.accent} />
          </View>
          <Text style={styles.emptyTitle}>{activeTab.title}</Text>
          <Text style={styles.emptyBody}>{activeTab.body}</Text>
          {activeCta ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={activeCta.label}
              onPress={() => navigation.navigate(activeCta.target)}
              style={styles.cta}
            >
              <Ionicons name={activeCta.icon} size={16} color="#fff" />
              <Text style={styles.ctaText}>{activeCta.label}</Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>

      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuOpen(false)}
      >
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

            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setMenuOpen(false);
                onShareProfile();
              }}
              style={styles.menuItem}
            >
              <View style={styles.menuItemIcon}>
                <Ionicons name="share-social-outline" size={19} color={colors.text} />
              </View>
              <Text style={styles.menuItemText}>Share profile</Text>
              <Ionicons name="chevron-forward" size={17} color={colors.textFaint} />
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      <Modal
        visible={settingsOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setSettingsOpen(false)}
      >
        <View style={styles.settingsBackdrop}>
          <View style={[styles.settingsSheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
            <View style={styles.settingsHeader}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Back to profile"
                onPress={() => setSettingsOpen(false)}
                style={styles.closeButton}
              >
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
                    onPress={() => setMode(themeMode)}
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
    },
    content: {
      width: '100%',
      maxWidth: 560,
      alignSelf: 'center',
      paddingHorizontal: 16,
    },
    topbar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    pageTitle: {
      color: colors.text,
      fontSize: 24,
      fontWeight: '800',
    },
    topbarActions: {
      flexDirection: 'row',
      gap: 8,
    },
    iconButton: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 20,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      backgroundColor: colors.bgSoft,
    },
    hero: {
      marginBottom: 18,
    },
    banner: {
      height: 118,
      borderRadius: 22,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      overflow: 'hidden',
    },
    bannerGem: {
      position: 'absolute',
      right: -20,
      bottom: -34,
      opacity: 0.16,
      transform: [{ rotate: '-12deg' }],
    },
    avatarRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginTop: -46,
      paddingHorizontal: 4,
    },
    avatarRing: {
      width: 96,
      height: 96,
      borderRadius: 48,
      padding: 3,
      borderWidth: 2,
      borderColor: colors.accent,
      backgroundColor: colors.bg,
    },
    avatar: {
      flex: 1,
      borderRadius: 44,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.placeholder,
    },
    avatarLetter: {
      color: colors.text,
      fontSize: 34,
      fontWeight: '800',
    },
    editButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 14,
      paddingVertical: 9,
      borderRadius: 999,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.lineStrong,
      backgroundColor: colors.bgSoft,
    },
    editButtonText: {
      color: colors.text,
      fontSize: 12.5,
      fontWeight: '700',
    },
    identity: {
      marginTop: 12,
      gap: 5,
      paddingHorizontal: 4,
    },
    nameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    name: {
      color: colors.text,
      fontSize: 22,
      fontWeight: '800',
    },
    bio: {
      color: colors.textMuted,
      fontSize: 13.5,
      lineHeight: 19,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 1,
    },
    metaText: {
      color: colors.textFaint,
      fontSize: 11.5,
      fontWeight: '600',
    },
    metaDot: {
      width: 3,
      height: 3,
      borderRadius: 2,
      backgroundColor: colors.lineStrong,
    },
    stats: {
      flexDirection: 'row',
      gap: 10,
      marginBottom: 18,
    },
    statCard: {
      flex: 1,
      alignItems: 'center',
      gap: 2,
      paddingVertical: 12,
      borderRadius: 16,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      backgroundColor: colors.bgSoft,
    },
    statValue: {
      color: colors.text,
      fontSize: 18,
      fontWeight: '800',
    },
    statLabel: {
      color: colors.textMuted,
      fontSize: 11.5,
      fontWeight: '600',
    },
    tabs: {
      flexDirection: 'row',
      gap: 4,
      padding: 4,
      borderRadius: 999,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      backgroundColor: colors.bgSoft,
    },
    tab: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingVertical: 9,
      borderRadius: 999,
    },
    tabActive: {
      backgroundColor: colors.accentDim,
    },
    tabLabel: {
      color: colors.textMuted,
      fontSize: 12.5,
      fontWeight: '700',
    },
    tabLabelActive: {
      color: colors.text,
    },
    panel: {
      marginTop: 14,
      minHeight: 264,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingHorizontal: 24,
      paddingVertical: 32,
      borderRadius: 20,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      backgroundColor: colors.bgSoft,
    },
    emptyIconWrap: {
      width: 56,
      height: 56,
      borderRadius: 28,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.accentDim,
      marginBottom: 4,
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '700',
    },
    emptyBody: {
      maxWidth: 280,
      color: colors.textMuted,
      fontSize: 12.5,
      lineHeight: 18,
      textAlign: 'center',
    },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 10,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 999,
      backgroundColor: colors.accent,
    },
    ctaText: {
      color: '#fff',
      fontSize: 12.5,
      fontWeight: '700',
    },
    backdrop: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0,0,0,0.42)',
    },
    menuSheet: {
      backgroundColor: colors.bgSoft,
      paddingHorizontal: 18,
      paddingTop: 10,
      paddingBottom: 28,
      borderTopLeftRadius: 18,
      borderTopRightRadius: 18,
    },
    sheetHandle: {
      width: 34,
      height: 4,
      alignSelf: 'center',
      borderRadius: 2,
      backgroundColor: colors.lineStrong,
      marginBottom: 17,
    },
    sheetTitle: {
      color: colors.text,
      fontSize: 17,
      fontWeight: '800',
      marginBottom: 12,
    },
    menuItem: {
      minHeight: 52,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.line,
    },
    menuItemIcon: {
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
      backgroundColor: colors.placeholder,
    },
    menuItemText: {
      flex: 1,
      color: colors.text,
      fontSize: 14,
      fontWeight: '600',
    },
    settingsBackdrop: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0,0,0,0.42)',
    },
    settingsSheet: {
      minHeight: 330,
      backgroundColor: colors.bg,
      paddingHorizontal: 18,
      paddingTop: 15,
      borderTopLeftRadius: 18,
      borderTopRightRadius: 18,
    },
    settingsHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 25,
    },
    closeButton: {
      width: 36,
      height: 36,
      alignItems: 'center',
      justifyContent: 'center',
    },
    settingsTitle: {
      color: colors.text,
      fontSize: 17,
      fontWeight: '800',
    },
    settingsEyebrow: {
      color: colors.textFaint,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.1,
      marginBottom: 13,
    },
    settingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
      marginBottom: 17,
    },
    settingIcon: {
      width: 38,
      height: 38,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 19,
      backgroundColor: colors.accentDim,
    },
    settingCopy: {
      flex: 1,
    },
    settingTitle: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '700',
    },
    settingDescription: {
      color: colors.textMuted,
      fontSize: 11,
      marginTop: 3,
    },
    themeOptions: {
      flexDirection: 'row',
      gap: 10,
    },
    themeOption: {
      flex: 1,
      minHeight: 48,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingHorizontal: 10,
      borderRadius: 9,
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.bgSoft,
    },
    themeOptionSelected: {
      borderColor: colors.accent,
      backgroundColor: colors.accentDim,
    },
    themeOptionText: {
      color: colors.textMuted,
      fontSize: 13,
      fontWeight: '700',
    },
    themeOptionTextSelected: {
      color: colors.text,
    },
  });
}
