import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, NAV_HEIGHT } from '../theme/colors';
import { useToast } from '../utils/Toast';

const CHIPS = ['For you', 'Live', 'Fashion', 'Tech', 'Food', 'Travel', 'Nature', 'Sports'];

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const { toast } = useToast();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 12 }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Discover</Text>

        <Pressable style={styles.search} onPress={() => toast('Search coming soon')}>
          <Text style={styles.searchText}>Search GEM…</Text>
        </Pressable>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {CHIPS.map((c, i) => (
            <Pressable
              key={c}
              style={[styles.chip, i === 0 && styles.chipOn]}
              onPress={() => toast(`${c} — coming soon`)}
            >
              <Text style={[styles.chipText, i === 0 && styles.chipTextOn]}>{c}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Trending lives in your feed</Text>
          <Text style={styles.emptyBody}>
            Swipe through Home — trending topics and live rooms appear between posts.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: NAV_HEIGHT + 32,
    maxWidth: 560,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
    marginBottom: 14,
  },
  search: {
    backgroundColor: colors.placeholder,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    marginBottom: 14,
  },
  searchText: {
    color: colors.textFaint,
    fontSize: 14,
  },
  chips: {
    gap: 8,
    paddingBottom: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.placeholder,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  chipOn: {
    backgroundColor: colors.accentDim,
    borderColor: colors.accent,
  },
  chipText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextOn: {
    color: '#fff',
  },
  empty: {
    marginTop: 48,
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 8,
  },
  emptyTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyBody: {
    color: colors.textMuted,
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
  },
});
