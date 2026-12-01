import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorPalette } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';

type Props = {
  variant?: 'overlay' | 'surface';
  onSearch: () => void;
  onHeaderLayout?: (height: number) => void;
};

/**
 * Floating top bar over the full-screen feed. pointerEvents="box-none"
 * keeps vertical paging available underneath the header.
 */
export function FeedHeader({ variant = 'overlay', onSearch, onHeaderLayout }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const isOverlay = variant === 'overlay';

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrap,
        { paddingTop: insets.top + 4 },
        !isOverlay && { backgroundColor: colors.bg, borderBottomColor: colors.line, borderBottomWidth: StyleSheet.hairlineWidth },
      ]}
      onLayout={(event) => onHeaderLayout?.(event.nativeEvent.layout.height)}
    >
      {isOverlay && (
        <LinearGradient
          pointerEvents="none"
          style={styles.scrim}
          colors={['rgba(8,7,11,0.72)', 'rgba(8,7,11,0.30)', 'rgba(8,7,11,0)']}
        />
      )}
      <View style={styles.row}>
        <Text style={[styles.logo, !isOverlay && styles.logoSurface]} numberOfLines={1}>
          GEM
        </Text>

        <Pressable
          onPress={onSearch}
          style={[styles.search, !isOverlay && styles.searchSurface]}
          accessibilityRole="button"
          accessibilityLabel="Search"
          hitSlop={6}
        >
          <Ionicons name="search" size={17} color={isOverlay ? '#fff' : colors.textMuted} />
          <Text style={[styles.searchLabel, isOverlay && styles.searchLabelOverlay]}>Search</Text>
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 130,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  logo: {
    color: '#fff',
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 2.5,
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  logoSurface: {
    color: colors.text,
    textShadowColor: 'transparent',
  },
  search: {
    minWidth: 88,
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 11,
    backgroundColor: 'rgba(12,10,16,0.55)',
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  searchSurface: {
    backgroundColor: colors.placeholder,
    borderColor: colors.line,
  },
  searchLabel: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  searchLabelOverlay: {
    color: 'rgba(255,255,255,0.92)',
  },
  });
}
