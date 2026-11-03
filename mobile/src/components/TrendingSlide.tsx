import React, { memo } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TrendingData } from '../types';
import { colors, NAV_HEIGHT } from '../theme/colors';
import { useToast } from '../utils/Toast';

type Props = {
  data: TrendingData;
  height: number;
};

function TrendingSlideImpl({ data, height }: Props) {
  const { toast } = useToast();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, 480);

  return (
    <View style={[styles.wrap, { height }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 72,
            paddingBottom: NAV_HEIGHT + insets.bottom + 16,
            alignSelf: 'center',
            width: contentWidth,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Text style={styles.h2}>Discover</Text>
          <View style={styles.tag}>
            <Text style={styles.tagText}>TRENDING</Text>
          </View>
        </View>

        <Pressable style={styles.live} onPress={() => toast('Joining live stream…')}>
          <Image source={{ uri: data.mainLive.img }} style={styles.liveImg} />
          <LinearGradient
            style={styles.liveOverlay}
            colors={['rgba(8,4,5,0)', 'rgba(8,4,5,0.82)']}
            locations={[0.55, 1]}
          />
          <View style={styles.liveOverlay} />
          <View style={styles.liveInfo}>
            <Text style={styles.liveTitle} numberOfLines={1}>
              {data.mainLive.title}
            </Text>
            <Text style={styles.liveMeta} numberOfLines={1}>
              {data.mainLive.host} • {data.mainLive.watchers} watching
            </Text>
          </View>
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={styles.h4}>Trending Now</Text>
          <Pressable onPress={() => toast('Loading all trending topics…')}>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>

        <View style={styles.grid}>
          {data.items.map((item) => (
            <Pressable
              key={item.tag}
              style={styles.cell}
              onPress={() => toast(`Opening ${item.tag}…`)}
            >
              <Image source={{ uri: item.img }} style={styles.cellImg} />
              <LinearGradient
                style={styles.cellOverlay}
                colors={['rgba(8,4,5,0)', 'rgba(8,4,5,0.85)']}
                locations={[0.45, 1]}
              />
              <View style={styles.cellOverlay} />
              <View style={styles.cellTag}>
                <Text style={styles.cellTagText}>{item.tag}</Text>
                <Text style={styles.cellPosts}>{item.posts}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

export const TrendingSlide = memo(TrendingSlideImpl);

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    backgroundColor: colors.bg,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: NAV_HEIGHT + 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  h2: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  tag: {
    backgroundColor: colors.accentDim,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  tagText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  live: {
    borderRadius: 20,
    overflow: 'hidden',
    aspectRatio: 2,
    backgroundColor: colors.placeholder,
    marginBottom: 18,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  liveImg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.85,
  },
  liveOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  liveInfo: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
  },
  liveTitle: {
    color: '#fff',
    fontSize: 16.5,
    fontWeight: '700',
    marginBottom: 3,
  },
  liveMeta: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12.5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  h4: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  seeAll: {
    color: colors.navActive,
    fontSize: 13,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  cell: {
    width: '48%',
    aspectRatio: 1.35,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.placeholder,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  cellImg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.88,
  },
  cellOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cellTag: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    right: 10,
  },
  cellTagText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  cellPosts: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    marginTop: 2,
  },
});
