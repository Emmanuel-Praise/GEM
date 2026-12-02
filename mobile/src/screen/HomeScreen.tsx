import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Modal,
  Platform,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { fetchPosts } from '../api/client';
import { PostSlide } from '../components/PostSlide';
import { TrendingSlide } from '../components/TrendingSlide';
import { CommentsDrawer } from '../components/CommentsDrawer';
import { LoadingGem } from '../components/LoadingGem';
import { FeedHeader } from '../components/FeedHeader';
import SearchScreen from './SearchScreen';
import { TRENDING_SLOTS } from '../data/mockPosts';
import { FeedItem, Post } from '../types';
import { ColorPalette } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';

function buildFeed(posts: Post[], offset = 0): FeedItem[] {
  const items: FeedItem[] = [];
  let trendingIdx = offset;
  posts.forEach((post, i) => {
    items.push({ kind: 'post', key: `p-${post.id}`, post });
    if ((i + 1) % 3 === 0) {
      const slot = TRENDING_SLOTS[trendingIdx % TRENDING_SLOTS.length];
      items.push({ kind: 'trending', key: `t-${trendingIdx}`, data: slot });
      trendingIdx += 1;
    }
  });
  return items;
}

export default function HomeScreen() {
  const { colors, mode } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { height, width } = useWindowDimensions();
  // Feed stays phone-shaped on tablets: capped to a centered column,
  // a bit wider on large tablets so it doesn't feel like a skinny strip.
  const feedWidth = Math.min(width, width > 768 ? 560 : 480);
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [headerBottom, setHeaderBottom] = useState(0);
  // Keep video audio on for mobile playback; web requires muted autoplay.
  const videoMuted = Platform.OS === 'web';
  const [commentPost, setCommentPost] = useState<Post | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const searchPosts = useMemo(
    () => feed.filter((f): f is Extract<FeedItem, { kind: 'post' }> => f.kind === 'post').map((f) => f.post),
    [feed]
  );

  // Guards against onEndReached firing again while a page is still in flight,
  // which used to append the same posts twice (and duplicate list keys).
  const loadingMoreRef = useRef(false);

  const loadPage = useCallback(async (p: number) => {
    if (loadingMoreRef.current) return;
    loadingMoreRef.current = true;
    try {
      const { items: posts, hasMore: more } = await fetchPosts(p, 10);
      if (posts.length > 0) {
        const items = buildFeed(posts, (p - 1) * 5);
        setFeed((prev) => (p === 1 ? items : [...prev, ...items]));
        setPage(p);
      }
      setHasMore(more && posts.length > 0);
    } finally {
      loadingMoreRef.current = false;
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      await loadPage(1);
      if (mounted) setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [loadPage]);

  // Stable identities for FlatList (must not change between renders).
  const [onViewableItemsChanged] = useState(
    () =>
      ({ viewableItems }: { viewableItems: { index?: number | null; item?: unknown }[] }) => {
        const first = viewableItems[0];
        if (first?.item) {
          const feedItem = first.item as FeedItem;
          if (feedItem?.key) {
            setActiveKey(feedItem.key);
            if (typeof first.index === 'number') setActiveIdx(first.index);
          }
        }
      }
  );

  const [viewConfig] = useState({ itemVisiblePercentThreshold: 60 });
  // Only slides within ±1 of the active slide mount their video players,
  // so scrolling never buffers a whole stack of videos at once.
  const renderItem = useCallback(
    ({ item, index }: { item: FeedItem; index: number }) => {
      const nearActive = Math.abs(index - activeIdx) <= 1;
      const slide =
        item.kind === 'trending' ? (
          <TrendingSlide data={item.data} height={height} />
        ) : (
          <PostSlide
            post={item.post}
            height={height}
            active={item.key === activeKey}
            preload={nearActive}
            muted={videoMuted}
            headerBottom={headerBottom}
            onOpenComments={setCommentPost}
          />
        );
      return (
        <View style={[styles.slideWrap, { width: feedWidth, height }]}>{slide}</View>
      );
    },
    [activeIdx, activeKey, feedWidth, headerBottom, height, styles, videoMuted]
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <LoadingGem size={130} />
      </View>
    );
  }

  const vignette = Math.max(0, (width - feedWidth) / 2);
  const vignetteColors: [string, string, string] = mode === 'dark'
    ? ['rgba(8,7,11,0.96)', 'rgba(8,7,11,0.55)', 'rgba(8,7,11,0)']
    : ['rgba(244,246,247,0.96)', 'rgba(244,246,247,0.55)', 'rgba(244,246,247,0)'];

  return (
    <View style={styles.container}>
      {vignette >= 40 ? (
        <>
          <LinearGradient
            pointerEvents="none"
            style={[styles.vignette, { width: vignette, left: 0 }]}
            colors={vignetteColors}
          />
          <LinearGradient
            pointerEvents="none"
            style={[styles.vignette, { width: vignette, right: 0 }]}
            colors={[vignetteColors[2], vignetteColors[1], vignetteColors[0]]}
          />
        </>
      ) : null}
      <FlatList
        data={feed}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        pagingEnabled
        snapToInterval={height}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        showsVerticalScrollIndicator={false}
        getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
        onEndReachedThreshold={0.6}
        onEndReached={() => {
          if (hasMore) loadPage(page + 1);
        }}
        windowSize={5}
        maxToRenderPerBatch={3}
        initialNumToRender={2}
        removeClippedSubviews
      />

      <FeedHeader
        onSearch={() => setSearchOpen(true)}
        onHeaderLayout={setHeaderBottom}
      />

      <Modal
        visible={searchOpen}
        animationType="slide"
        onRequestClose={() => setSearchOpen(false)}
        statusBarTranslucent
      >
        <SearchScreen posts={searchPosts} onClose={() => setSearchOpen(false)} />
      </Modal>

      <CommentsDrawer
        // Remount per post so the draft and local replies never leak
        // from one comment thread into the next.
        key={commentPost?.id ?? 'closed'}
        post={commentPost}
        onClose={() => setCommentPost(null)}
        onCommentAdded={() => {
          setCommentPost((p) => (p ? { ...p, comments: p.comments + 1 } : p));
        }}
      />
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
  },
  slideWrap: {
    backgroundColor: colors.bg,
    overflow: 'hidden',
  },
  vignette: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    zIndex: 1,
  },
  loading: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  });
}
