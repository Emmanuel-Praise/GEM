import React, { useMemo, useState } from 'react';
import {
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Post, isTextOnly } from '../types';
import { ColorPalette } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';
import { fmtCount } from '../utils/format';

type Props = {
  posts: Post[];
  onClose: () => void;
};

type Suggestion = {
  key: string;
  kind: 'user' | 'tag' | 'term';
  label: string;
  sub?: string;
};

function extractHashtags(posts: Post[]): string[] {
  const set = new Set<string>();
  posts.forEach((p) => {
    const matches = p.caption.match(/#[\p{L}\p{N}_]+/gu);
    matches?.forEach((m) => set.add(m.slice(1).toLowerCase()));
  });
  return [...set];
}

function extractUsers(posts: Post[]): { name: string; likes: number }[] {
  const map = new Map<string, number>();
  posts.forEach((p) => {
    map.set(p.username, (map.get(p.username) ?? 0) + p.likes);
  });
  return [...map.entries()]
    .map(([name, likes]) => ({ name, likes }))
    .sort((a, b) => b.likes - a.likes);
}

function matchesPost(post: Post, q: string): boolean {
  return (
    post.username.toLowerCase().includes(q) ||
    post.caption.toLowerCase().includes(q) ||
    (post.images?.some((u) => u.toLowerCase().includes(q)) ?? false)
  );
}

/**
 * TikTok-style search: recents + suggestions while idle, live suggestions
 * while typing, and results-first list once a search runs.
 */
export default function SearchScreen({ posts, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [recent, setRecent] = useState<string[]>([]);

  const users = useMemo(() => extractUsers(posts), [posts]);
  const tags = useMemo(() => extractHashtags(posts), [posts]);

  const ql = query.trim().toLowerCase().replace(/^#/, '');

  // Live suggestions as the user types (or the default "you may like" set).
  const suggestions: Suggestion[] = useMemo(() => {
    const out: Suggestion[] = [];
    if (ql) {
      users
        .filter((u) => u.name.toLowerCase().includes(ql))
        .slice(0, 5)
        .forEach((u) =>
          out.push({
            key: `u-${u.name}`,
            kind: 'user',
            label: u.name,
            sub: `${fmtCount(u.likes)} likes`,
          })
        );
      tags
        .filter((t) => t.includes(ql))
        .slice(0, 5)
        .forEach((t) => out.push({ key: `t-${t}`, kind: 'tag', label: t }));
      if (!out.some((s) => s.label.toLowerCase() === ql)) {
        out.push({ key: `q-${ql}`, kind: 'term', label: ql });
      }
      return out.slice(0, 8);
    }
    users.slice(0, 4).forEach((u) =>
      out.push({
        key: `u-${u.name}`,
        kind: 'user',
        label: u.name,
        sub: `${fmtCount(u.likes)} likes`,
      })
    );
    tags.slice(0, 4).forEach((t) => out.push({ key: `t-${t}`, kind: 'tag', label: t }));
    return out;
  }, [ql, users, tags]);

  const results = useMemo(() => {
    if (!submitted) return [];
    const q = submitted.trim().toLowerCase();
    if (!q) return [];
    return posts.filter((p) => matchesPost(p, q));
  }, [posts, submitted]);

  const runSearch = (raw: string) => {
    const term = raw.trim();
    if (!term) return;
    setQuery(term);
    setSubmitted(term);
    setRecent((prev) => [term, ...prev.filter((r) => r !== term)].slice(0, 8));
    Keyboard.dismiss();
  };

  const fillInput = (term: string) => {
    setQuery(term);
    setSubmitted(term);
    setRecent((prev) => [term, ...prev.filter((r) => r !== term)].slice(0, 8));
  };

  const clearAllRecent = () => setRecent([]);

  const renderSuggestion = (s: Suggestion) => (
    <Pressable
      key={s.key}
      style={styles.sugRow}
      onPress={() => fillInput(s.kind === 'tag' ? `#${s.label}` : s.label)}
      accessibilityRole="button"
    >
      <View style={styles.sugIcon}>
        <Ionicons
          name={s.kind === 'user' ? 'person-outline' : s.kind === 'tag' ? 'pricetag-outline' : 'search-outline'}
          size={16}
          color={colors.textMuted}
        />
      </View>
      <View style={styles.sugMeta}>
        <Text style={styles.sugLabel} numberOfLines={1}>
          {s.kind === 'tag' ? `#${s.label}` : s.label}
        </Text>
        {s.sub ? <Text style={styles.sugSub}>{s.sub}</Text> : null}
      </View>
      <Ionicons name="arrow-up-outline" size={16} color={colors.textFaint} style={styles.sugArrow} />
    </Pressable>
  );

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 6 }]}>
      <View style={styles.bar}>
        <Pressable
          onPress={onClose}
          hitSlop={10}
          style={styles.back}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={26} color={colors.text} />
        </Pressable>

        <View style={styles.inputWrap}>
          <Ionicons name="search" size={16} color={colors.textFaint} />
          <TextInput
            value={query}
            onChangeText={(t) => {
              setQuery(t);
              if (submitted) setSubmitted(null);
            }}
            placeholder="Search GEM"
            placeholderTextColor={colors.textFaint}
            style={styles.input}
            autoFocus
            returnKeyType="search"
            onSubmitEditing={() => runSearch(query)}
            selectionColor={colors.accent}
            accessibilityLabel="Search input"
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery('')} hitSlop={8} accessibilityLabel="Clear">
              <Ionicons name="close-circle" size={17} color={colors.textFaint} />
            </Pressable>
          ) : null}
        </View>

        <Pressable onPress={() => runSearch(query)} hitSlop={8} style={styles.goBtn}>
          <Text style={styles.goText}>Search</Text>
        </Pressable>
      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {submitted ? (
          <View style={styles.block}>
            <View style={styles.blockHead}>
              <Text style={styles.blockTitle}>
                {results.length} result{results.length === 1 ? '' : 's'}
              </Text>
              <Text style={styles.blockSub} numberOfLines={1}>
                for “{submitted}”
              </Text>
            </View>

            {results.length === 0 ? (
              <View style={styles.empty}>
                <Ionicons name="search-outline" size={30} color={colors.textFaint} />
                <Text style={styles.emptyTitle}>No results for “{submitted}”</Text>
                <Text style={styles.emptyBody}>Try a different name, word, or #hashtag.</Text>
              </View>
            ) : (
              results.map((post) => {
                const thumbUri = post.images?.[0] ?? post.imageUrl ?? null;
                return (
                  <Pressable
                    key={`r-${post.id}`}
                    style={styles.resultRow}
                    onPress={onClose}
                    accessibilityRole="button"
                  >
                    {thumbUri ? (
                      <Image source={{ uri: thumbUri }} style={styles.thumb} resizeMode="cover" />
                    ) : isTextOnly(post) ? (
                      <View style={[styles.thumb, styles.thumbText]}>
                        <Text style={styles.thumbGlyph}>Aa</Text>
                      </View>
                    ) : (
                      <View style={styles.thumb}>
                        <Ionicons name="play-circle-outline" size={24} color={colors.textMuted} />
                      </View>
                    )}
                    <View style={styles.resultMeta}>
                      <Text style={styles.resultUser} numberOfLines={1}>
                        @{post.username}
                      </Text>
                      <Text style={styles.resultCaption} numberOfLines={2}>
                        {post.caption}
                      </Text>
                      <Text style={styles.resultStats}>
                        {fmtCount(post.likes)} likes · {post.timeAgo}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={colors.textFaint} />
                  </Pressable>
                );
              })
            )}
          </View>
        ) : null}

        {!submitted && recent.length > 0 && !query ? (
          <View style={styles.block}>
            <View style={styles.blockHead}>
              <Text style={styles.blockTitle}>Recent searches</Text>
              <Pressable onPress={clearAllRecent} hitSlop={8}>
                <Text style={styles.clearAll}>Clear</Text>
              </Pressable>
            </View>
            <View style={styles.chips}>
              {recent.map((r) => (
                <Pressable
                  key={`rec-${r}`}
                  style={styles.chip}
                  onPress={() => fillInput(r)}
                  accessibilityRole="button"
                >
                  <Ionicons name="time-outline" size={13} color={colors.textMuted} />
                  <Text style={styles.chipText} numberOfLines={1}>
                    {r}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}

        <View style={styles.block}>
          <View style={styles.blockHead}>
            <Text style={styles.blockTitle}>{query ? 'Suggestions' : 'You may like'}</Text>
          </View>
          {suggestions.map(renderSuggestion)}
        </View>
      </ScrollView>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  back: {
    paddingVertical: 4,
  },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: colors.placeholder,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 14.5,
    padding: 0,
  },
  goBtn: {
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  goText: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: '800',
  },
  content: {
    paddingBottom: 40,
  },
  block: {
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  blockHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  blockTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
  blockSub: {
    color: colors.textMuted,
    fontSize: 13,
    flexShrink: 1,
  },
  clearAll: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: 200,
    backgroundColor: colors.bgSoft,
    borderRadius: 999,
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  chipText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
    flexShrink: 1,
  },
  sugRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
  },
  sugIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.bgSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  sugMeta: {
    flex: 1,
    minWidth: 0,
  },
  sugLabel: {
    color: colors.text,
    fontSize: 14.5,
    fontWeight: '600',
  },
  sugSub: {
    color: colors.textFaint,
    fontSize: 12,
    marginTop: 1,
  },
  sugArrow: {
    transform: [{ rotate: '45deg' }],
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  thumb: {
    width: 58,
    height: 58,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.placeholder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbText: {
    backgroundColor: colors.accentDim,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  thumbGlyph: {
    color: colors.accent,
    fontSize: 17,
    fontWeight: '800',
  },
  resultMeta: {
    flex: 1,
    minWidth: 0,
  },
  resultUser: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '800',
  },
  resultCaption: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },
  resultStats: {
    color: colors.textFaint,
    fontSize: 11.5,
    marginTop: 3,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 36,
    gap: 6,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyBody: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
  },
  });
}
