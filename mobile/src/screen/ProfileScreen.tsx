import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, NAV_HEIGHT } from '../theme/colors';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 12 }]}>
      <View style={styles.cap}>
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
      </View>

      <View style={styles.emptyGrid}>
        <Text style={styles.emptyText}>No posts yet</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
  },
  name: {
    color: '#fff',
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
    color: '#fff',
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
});
