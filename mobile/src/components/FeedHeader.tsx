import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  activeTab: 'feed' | 'market';
  onFeed: () => void;
  onMarket: () => void;
  onSearch: () => void;
  onHeaderLayout?: (height: number) => void;
};

/**
 * Floating top bar over the full-screen feed: GEM wordmark, search pill,
 * and the Feed | Market segmented tabs. pointerEvents="box-none" everywhere
 * on the wrapper so vertical paging still works underneath.
 */
export function FeedHeader({ activeTab, onFeed, onMarket, onSearch, onHeaderLayout }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrap, { paddingTop: insets.top + 4 }]}
      onLayout={(event) => onHeaderLayout?.(event.nativeEvent.layout.height)}
    >
      <LinearGradient
        pointerEvents="none"
        style={styles.scrim}
        colors={['rgba(8,7,11,0.72)', 'rgba(8,7,11,0.30)', 'rgba(8,7,11,0)']}
      />
      <View style={styles.row}>
        <Text style={styles.logo} numberOfLines={1}>
          GEM
        </Text>

        <View style={styles.tabsSlot}>
          <View style={styles.tabs}>
            <Pressable
              onPress={onFeed}
              style={[styles.tab, activeTab === 'feed' && styles.tabOn]}
              accessibilityRole="tab"
              accessibilityState={{ selected: activeTab === 'feed' }}
              accessibilityLabel="Feed"
            >
              <Text style={[styles.tabText, activeTab === 'feed' && styles.tabTextOn]}>
                Feed
              </Text>
            </Pressable>
            <Pressable
              onPress={onMarket}
              style={[styles.tab, activeTab === 'market' && styles.tabOn]}
              accessibilityRole="tab"
              accessibilityState={{ selected: activeTab === 'market' }}
              accessibilityLabel="Market"
            >
              <Text style={[styles.tabText, activeTab === 'market' && styles.tabTextOn]}>
                Market
              </Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          onPress={onSearch}
          style={styles.search}
          accessibilityRole="search"
          accessibilityLabel="Search"
          hitSlop={6}
        >
          <Ionicons name="search" size={17} color="rgba(255,255,255,0.92)" />
          <Text style={styles.searchText}>Search</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  tabsSlot: {
    flex: 1,
    alignItems: 'center',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: 'rgba(12,10,16,0.55)',
    borderRadius: 999,
    padding: 3,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  tab: {
    flex: 1,
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 999,
    alignItems: 'center',
  },
  tabOn: {
    backgroundColor: '#fff',
  },
  tabText: {
    color: 'rgba(255,255,255,0.80)',
    fontSize: 13,
    fontWeight: '700',
  },
  tabTextOn: {
    color: '#141018',
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(12,10,16,0.55)',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  searchText: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 12.5,
    fontWeight: '600',
  },
});
