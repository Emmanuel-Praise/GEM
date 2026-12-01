import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorPalette, NAV_HEIGHT } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';
import { useToast } from '../utils/Toast';

export default function CreateScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const { toast } = useToast();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 12 }]}>
      <View style={styles.cap}>
      <Text style={styles.title}>Create</Text>
      <Text style={styles.sub}>Share something with the GEM community</Text>

      <View style={styles.drop}>
        <View style={styles.plusRing}>
          <Text style={styles.plusGlyph}>+</Text>
        </View>
        <Text style={styles.dropTitle}>New post</Text>
        <Text style={styles.dropBody}>Photo, video, or go live</Text>
      </View>

      <View style={styles.row}>
        <Pressable style={styles.opt} onPress={() => toast('Camera — coming soon')}>
          <Text style={styles.optText}>Camera</Text>
        </Pressable>
        <Pressable style={styles.opt} onPress={() => toast('Gallery — coming soon')}>
          <Text style={styles.optText}>Gallery</Text>
        </Pressable>
        <Pressable style={styles.opt} onPress={() => toast('Live — coming soon')}>
          <Text style={styles.optText}>Go live</Text>
        </Pressable>
      </View>
      </View>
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
  cap: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  sub: {
    color: colors.textMuted,
    fontSize: 14,
    marginTop: 4,
    marginBottom: 24,
  },
  drop: {
    borderRadius: 24,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.lineStrong,
    backgroundColor: colors.bgSoft,
    alignItems: 'center',
    paddingVertical: 48,
    gap: 8,
  },
  plusRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.accentDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  plusGlyph: {
    color: colors.accent,
    fontSize: 34,
    fontWeight: '500',
    marginTop: -2,
  },
  dropTitle: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  dropBody: {
    color: colors.textMuted,
    fontSize: 13,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  opt: {
    flex: 1,
    backgroundColor: colors.placeholder,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  optText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  });
}
