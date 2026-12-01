import React, { memo } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TrendingData } from '../types';
import { ColorPalette, NAV_HEIGHT } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';
import { useToast } from '../utils/Toast';

type Props = {
  data: TrendingData;
  height: number;
};

const ABSOLUTE_FILL = {
  position: 'absolute' as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
};

function TrendingSlideImpl({ data, height }: Props) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const { toast } = useToast();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, 480);
  const availableHeight = Math.max(
    0,
    height - insets.top - 72 - NAV_HEIGHT - insets.bottom - 12
  );
  const featureHeight = Math.max(88, Math.min(190, availableHeight * 0.27));
  const cellWidth = (contentWidth - 32 - 10) / 2;
  const cellHeight = Math.max(64, Math.min(cellWidth / 1.55, availableHeight * 0.18));

  return (
    <View style={[styles.wrap, { height }]}>
      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + 72,
            paddingBottom: NAV_HEIGHT + insets.bottom + 12,
            alignSelf: 'center',
            width: contentWidth,
          },
        ]}
      >
        <View style={styles.headerRow}>
          <View style={styles.heading}>
            <Text style={styles.eyebrow}>GEM DISCOVER</Text>
            <Text style={styles.title}>Trending</Text>
          </View>
          <View style={styles.trendingPill}>
            <Ionicons name="sparkles" size={13} color={colors.accent} />
            <Text style={styles.trendingPillText}>FOR YOU</Text>
          </View>
        </View>

        <Pressable
          style={[styles.feature, { height: featureHeight }]}
          onPress={() => toast('Joining live stream…')}
          accessibilityRole="button"
          accessibilityLabel={`Join live: ${data.mainLive.title}`}
        >
          <Image source={{ uri: data.mainLive.img }} style={styles.featureImage} />
          <LinearGradient
            pointerEvents="none"
            style={styles.featureOverlay}
            colors={['rgba(8,7,11,0.06)', 'rgba(8,7,11,0.18)', 'rgba(8,7,11,0.88)']}
            locations={[0, 0.42, 1]}
          />
          <View style={styles.featureTop}>
            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveBadgeText}>LIVE NOW</Text>
            </View>
            <View style={styles.viewerBadge}>
              <Ionicons name="eye-outline" size={13} color="#fff" />
              <Text style={styles.viewerText}>{data.mainLive.watchers}</Text>
            </View>
          </View>
          <View style={styles.featureInfo}>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle} numberOfLines={1}>
                {data.mainLive.title}
              </Text>
              <Text style={styles.featureHost} numberOfLines={1}>
                {data.mainLive.host} is live
              </Text>
            </View>
            <View style={styles.joinButton}>
              <Ionicons name="arrow-forward" size={18} color="#fff" />
            </View>
          </View>
        </Pressable>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Popular topics</Text>
            <Text style={styles.sectionSubtitle}>What people are sharing</Text>
          </View>
          <Pressable
            style={styles.seeAllButton}
            onPress={() => toast('Loading all trending topics…')}
            accessibilityRole="button"
            accessibilityLabel="See all trending topics"
          >
            <Text style={styles.seeAll}>See all</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.accent} />
          </Pressable>
        </View>

        <View style={styles.grid}>
          {data.items.map((item, index) => (
            <Pressable
              key={item.tag}
              style={[styles.cell, { height: cellHeight }]}
              onPress={() => toast(`Opening ${item.tag}…`)}
              accessibilityRole="button"
              accessibilityLabel={`${item.tag}, ${item.posts}`}
            >
              <Image source={{ uri: item.img }} style={styles.cellImage} />
              <LinearGradient
                pointerEvents="none"
                style={styles.cellOverlay}
                colors={['rgba(8,7,11,0.02)', 'rgba(8,7,11,0.78)']}
                locations={[0.2, 1]}
              />
              <View style={styles.rankBadge}>
                <Text style={styles.rankText}>{String(index + 1).padStart(2, '0')}</Text>
              </View>
              <View style={styles.cellInfo}>
                <Text style={styles.cellTag} numberOfLines={1}>
                  {item.tag}
                </Text>
                <Text style={styles.cellPosts} numberOfLines={1}>
                  {item.posts}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

export const TrendingSlide = memo(TrendingSlideImpl);

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      width: '100%',
      backgroundColor: colors.bg,
    },
    content: {
      flex: 1,
      paddingHorizontal: 16,
      justifyContent: 'center',
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    heading: {
      gap: 1,
    },
    eyebrow: {
      color: colors.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.6,
    },
    title: {
      color: colors.text,
      fontSize: 23,
      fontWeight: '900',
      letterSpacing: -0.7,
    },
    trendingPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: 999,
      backgroundColor: colors.accentDim,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
    },
    trendingPillText: {
      color: colors.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.8,
    },
    feature: {
      overflow: 'hidden',
      borderRadius: 20,
      backgroundColor: colors.placeholder,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      marginBottom: 14,
    },
    featureImage: {
      ...ABSOLUTE_FILL,
      width: '100%',
      height: '100%',
    },
    featureOverlay: {
      ...ABSOLUTE_FILL,
    },
    featureTop: {
      position: 'absolute',
      top: 11,
      left: 11,
      right: 11,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    liveBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 9,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: colors.accent,
    },
    liveDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: '#fff',
    },
    liveBadgeText: {
      color: '#fff',
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.6,
    },
    viewerBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 8,
      paddingVertical: 5,
      borderRadius: 999,
      backgroundColor: 'rgba(8,7,11,0.48)',
    },
    viewerText: {
      color: '#fff',
      fontSize: 10,
      fontWeight: '700',
    },
    featureInfo: {
      position: 'absolute',
      left: 13,
      right: 13,
      bottom: 11,
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 10,
    },
    featureText: {
      flex: 1,
      minWidth: 0,
    },
    featureTitle: {
      color: '#fff',
      fontSize: 15,
      fontWeight: '800',
      letterSpacing: -0.2,
    },
    featureHost: {
      color: 'rgba(255,255,255,0.78)',
      fontSize: 11,
      fontWeight: '600',
      marginTop: 3,
    },
    joinButton: {
      width: 34,
      height: 34,
      borderRadius: 17,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.accent,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 9,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '800',
    },
    sectionSubtitle: {
      color: colors.textMuted,
      fontSize: 10,
      marginTop: 2,
    },
    seeAllButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
      paddingVertical: 6,
      paddingLeft: 8,
    },
    seeAll: {
      color: colors.accent,
      fontSize: 11,
      fontWeight: '700',
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      rowGap: 8,
    },
    cell: {
      width: '48%',
      overflow: 'hidden',
      borderRadius: 15,
      backgroundColor: colors.placeholder,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
    },
    cellImage: {
      ...ABSOLUTE_FILL,
      width: '100%',
      height: '100%',
    },
    cellOverlay: {
      ...ABSOLUTE_FILL,
    },
    rankBadge: {
      position: 'absolute',
      top: 8,
      left: 8,
      paddingHorizontal: 6,
      paddingVertical: 3,
      borderRadius: 7,
      backgroundColor: colors.accent,
    },
    rankText: {
      color: '#fff',
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.4,
    },
    cellInfo: {
      position: 'absolute',
      left: 9,
      right: 9,
      bottom: 8,
    },
    cellTag: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '800',
    },
    cellPosts: {
      color: 'rgba(255,255,255,0.78)',
      fontSize: 9,
      fontWeight: '600',
      marginTop: 2,
    },
  });
}
