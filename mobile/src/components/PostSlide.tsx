import React, { memo, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  GestureResponderEvent,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useEvent } from 'expo';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useVideoPlayer,
  VideoPlayerStatus,
  VideoView,
} from 'expo-video';
import Svg, { Path } from 'react-native-svg';
import { Post, postImages } from '../types';
import { colors, radius } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';
import { fmtCount } from '../utils/format';
import { shareText } from '../utils/share';
import { useToast } from '../utils/Toast';

const ABS_FILL = {
  position: 'absolute' as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
};

const DEFAULT_VIDEO_ASPECT_RATIO = 9 / 16;
const CARD_LIFT = 20;

type Props = {
  post: Post;
  height: number;
  active: boolean;
  headerBottom: number;
  /** When false the video element is not mounted at all (poster shown instead). */
  preload?: boolean;
  muted: boolean;
  onOpenComments: (post: Post) => void;
};

// Native driver is unavailable on web (and just spams warnings there).
const NATIVE_DRIVER = Platform.OS !== 'web';

/**
 * expo-video's play()/pause() return a promise on web; calling pause while a
 * play() is still resolving rejects with AbortError. Always swallow those:
 * the last state we asked for is still the one that wins.
 */
function swallowAbort(p: unknown) {
  if (p && typeof (p as Promise<unknown>).catch === 'function') {
    (p as Promise<unknown>).catch(() => undefined);
  }
}

const GEM_PATH = 'M12 2 22 12 12 22 2 12z';

function GemIcon({ filled, size = 22, color = '#fff' }: { filled: boolean; size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={GEM_PATH}
        fill={filled ? colors.like : 'none'}
        stroke={filled ? colors.like : color}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ChatIcon({ color = '#fff' }: { color?: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Path
        d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z"
        fill="none"
        stroke={color}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ShareIcon({ color = '#fff' }: { color?: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Path
        d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v12M7 8l5-5 5 5"
        fill="none"
        stroke={color}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function SaveIcon({ filled, color = '#fff' }: { filled: boolean; color?: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Path
        d="M6 3h12v18l-6-4-6 4z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function Chevron({ color = 'rgba(255,255,255,0.55)' }: { color?: string }) {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24">
      <Path
        d="M9 6l6 6-6 6"
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function PlayGlyph() {
  return (
    <Svg width={30} height={30} viewBox="0 0 24 24">
      <Path d="M8 5v14l11-7z" fill="#fff" />
    </Svg>
  );
}

const POSTER_FIXED = {
  position: 'absolute' as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  width: '100%',
  height: '100%',
};

function PosterImage({ uri, fit = 'cover' }: { uri?: string | null; fit?: 'cover' | 'contain' }) {
  return (
    <Image
      source={{ uri: uri ?? undefined }}
      style={[StyleSheet.absoluteFill, POSTER_FIXED]}
      resizeMode={fit}
    />
  );
}

/**
 * Text-only post: the caption *is* the content, set large over the themed
 * gradient. The bottom card still lets people expand it.
 */
function TextHero({ post }: { post: Post }) {
  return (
    <View style={styles.textHero} pointerEvents="none">
      <View style={styles.textHeroBadge}>
        <Text style={styles.textHeroBadgeText}>TEXT</Text>
      </View>
      <Text style={styles.textHeroBody} numberOfLines={10} ellipsizeMode="tail">
        {post.caption}
      </Text>
    </View>
  );
}

/**
 * Multi-image post: horizontal paged swipe between images, with dots and a
 * counter. Photos keep their full frame; the post's gradient fills any space
 * left around portrait or landscape media.
 */
function ImageCarousel({
  images,
  width,
  onPress,
}: {
  images: string[];
  width: number;
  onPress?: (e?: GestureResponderEvent) => void;
}) {
  const [index, setIndex] = useState(0);
  const pageW = Math.max(1, width);

  return (
    <View style={StyleSheet.absoluteFill}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.x / pageW);
          setIndex(Math.min(images.length - 1, Math.max(0, i)));
        }}
        style={styles.carousel}
      >
        {images.map((uri, i) => (
          <Pressable
            key={`${uri}-${i}`}
            style={{ width: pageW, height: '100%' }}
            onPress={(e) => onPress?.(e)}
          >
            <Image source={{ uri }} style={styles.carouselImg} resizeMode="contain" />
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.dots} pointerEvents="none">
        {images.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === index && styles.dotOn]}
          />
        ))}
      </View>
      <View style={styles.counter} pointerEvents="none">
        <Text style={styles.counterText}>
          {index + 1}/{images.length}
        </Text>
      </View>
    </View>
  );
}

/**
 * Video is only *mounted* when the slide is close to being on screen.
 * expo-video starts buffering as soon as a player exists, so limiting how
 * many players exist at once is what makes videos start fast.
 * The poster image stays visible only until the first video frame renders.
 * Bundled clips (videoAsset) start
 * with zero network wait.
 */
function PostMedia({
  post,
  active,
  paused,
  shouldLoad,
  mediaWidth,
  mediaHeight,
  videoAspectRatio,
  headerBottom,
  cardHeight,
  muted,
  onPress,
}: {
  post: Post;
  active: boolean;
  paused: boolean;
  shouldLoad: boolean;
  mediaWidth: number;
  mediaHeight: number;
  videoAspectRatio?: number;
  headerBottom: number;
  cardHeight: number;
  muted: boolean;
  onPress?: (e?: GestureResponderEvent) => void;
}) {
  const videoSrc = post.videoAsset ?? post.videoUrl ?? null;

  if (videoSrc) {
    if (!shouldLoad) {
      return <PosterImage uri={post.imageUrl} fit="contain" />;
    }
    return (
      <LazyVideo
        src={videoSrc}
        poster={post.imageUrl}
        active={active}
        paused={paused}
        muted={muted}
        width={mediaWidth}
        height={mediaHeight}
        headerBottom={headerBottom}
        cardHeight={cardHeight}
        fallbackRatio={videoAspectRatio}
      />
    );
  }

  const images = postImages(post);
  if (images.length === 0) {
    return <TextHero post={post} />;
  }
  if (images.length === 1) {
    return <PosterImage uri={images[0]} fit="contain" />;
  }
  return <ImageCarousel images={images} width={mediaWidth} onPress={onPress} />;
}

function LazyVideo({
  src,
  poster,
  active,
  paused,
  muted,
  width,
  height,
  headerBottom,
  cardHeight,
  fallbackRatio,
}: {
  src: number | string;
  poster?: string | null;
  active: boolean;
  paused: boolean;
  muted: boolean;
  width: number;
  height: number;
  headerBottom: number;
  cardHeight: number;
  fallbackRatio?: number;
}) {
  const insets = useSafeAreaInsets();
  const player = useVideoPlayer(src, (p) => {
    p.loop = true;
    p.muted = true;
  });
  const status = useEvent(player, 'statusChange');
  const videoTrack = useEvent(player, 'videoTrackChange')?.videoTrack;
  const trackSize = videoTrack?.size;
  const measuredRatio = trackSize && trackSize.width > 0 && trackSize.height > 0
    ? trackSize.width / trackSize.height
    : undefined;
  const frameRatio =
    measuredRatio ??
    (fallbackRatio && Number.isFinite(fallbackRatio) && fallbackRatio > 0
      ? fallbackRatio
      : DEFAULT_VIDEO_ASPECT_RATIO);
  const headerOffset = headerBottom > 0 ? headerBottom : insets.top + 62;
  const availableTop = Math.min(height, headerOffset);
  const cardTop = cardHeight > 0
    ? Math.max(0, height - cardHeight - CARD_LIFT)
    : height - 150 - CARD_LIFT;
  const availableBottom = Math.max(availableTop, cardTop);
  const availableHeight = Math.max(1, availableBottom - availableTop);
  const frameWidth = Math.min(width, availableHeight * frameRatio);
  const frameHeight = frameWidth / frameRatio;
  const frameStyle = width > 0 && height > 0
    ? {
        position: 'absolute' as const,
        width: frameWidth,
        height: frameHeight,
        left: (width - frameWidth) / 2,
        top: availableTop + (availableHeight - frameHeight) / 2,
        right: undefined,
        bottom: undefined,
      }
    : undefined;
  const st: VideoPlayerStatus | undefined = status?.status;
  const buffering = !st || st === 'loading';
  const [frameRendered, setFrameRendered] = useState(false);

  useEffect(() => {
    // expo-video exposes muted as a mutable playback property.
    // eslint-disable-next-line react-hooks/immutability
    player.muted = muted;
  }, [muted, player]);

  useEffect(() => {
    if (active && !paused) {
      swallowAbort(player.play());
    } else {
      player.pause();
    }
    return () => swallowAbort(player.pause());
  }, [active, paused, player]);

  return (
    <>
      {poster ? (
        <Image
          source={{ uri: poster }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          blurRadius={28}
        />
      ) : null}
      {poster && !frameRendered ? (
        <Image
          source={{ uri: poster }}
          style={[StyleSheet.absoluteFill, POSTER_FIXED, frameStyle]}
          resizeMode="contain"
        />
      ) : null}
      <VideoView
        player={player}
        style={frameStyle ?? StyleSheet.absoluteFill}
        contentFit="contain"
        nativeControls={false}
        pointerEvents="none"
        onFirstFrameRender={() => setFrameRendered(true)}
      />
      {paused ? (
        <View style={[styles.pauseWrap, frameStyle ?? ABS_FILL]} pointerEvents="none">
          <View style={styles.pauseCircle}>
            <PlayGlyph />
          </View>
        </View>
      ) : null}
      {buffering && active ? (
        <View style={styles.bufferWrap} pointerEvents="none">
          <ActivityIndicator color="rgba(255,255,255,0.85)" />
        </View>
      ) : null}
    </>
  );
}

function PostSlideImpl({
  post,
  height,
  active,
  preload = true,
  muted,
  headerBottom,
  onOpenComments,
}: Props) {
  const { colors: themeColors, mode } = useAppTheme();
  const { toast } = useToast();
  const { width: winW } = useWindowDimensions();
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [following, setFollowing] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [expanded, setExpanded] = useState(false);
  const [capOpen, setCapOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [mediaW, setMediaW] = useState(winW);
  const [mediaH, setMediaH] = useState(height);
  const [cardHeight, setCardHeight] = useState(0);
  const [burstPos, setBurstPos] = useState({ x: 50, y: 40 });
  const [burstOpacity] = useState(() => new Animated.Value(0));
  const [burstScale] = useState(() => new Animated.Value(0.3));
  const [likePop] = useState(() => new Animated.Value(1));
  const mediaSize = useRef({ width: 1, height: 1 });
  const hasVideo = !!(post.videoAsset || post.videoUrl);
  // Multi-image slides own their tap handling (pages are Pressables inside
  // the horizontal ScrollView) so a full-bleed overlay can't block swiping.
  const isCarousel = !hasVideo && (post.images?.length ?? 0) > 1;
  const lastTap = useRef(0);
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const doLike = (on: boolean) => {
    setLiked(on);
    setLikes((n) => Math.max(0, n + (on ? 1 : -1)));
    if (on) {
      likePop.setValue(1);
      Animated.sequence([
        Animated.spring(likePop, { toValue: 1.28, useNativeDriver: NATIVE_DRIVER, speed: 40 }),
        Animated.spring(likePop, { toValue: 1, useNativeDriver: NATIVE_DRIVER, speed: 40 }),
      ]).start();
    }
  };

  const fireBurst = (xPct: number, yPct: number) => {
    burstOpacity.setValue(0);
    burstScale.setValue(0.3);
    setBurstPos({ x: xPct, y: yPct });
    Animated.parallel([
      Animated.timing(burstOpacity, { toValue: 1, duration: 160, useNativeDriver: NATIVE_DRIVER }),
      Animated.spring(burstScale, { toValue: 1, useNativeDriver: NATIVE_DRIVER, speed: 30 }),
    ]).start(() => {
      Animated.timing(burstOpacity, { toValue: 0, duration: 320, useNativeDriver: NATIVE_DRIVER }).start();
      Animated.timing(burstScale, { toValue: 1.1, duration: 320, useNativeDriver: NATIVE_DRIVER }).start();
    });
  };

  const onMediaPress = (e?: GestureResponderEvent) => {
    const now = Date.now();
    if (now - lastTap.current < 280) {
      if (tapTimer.current) clearTimeout(tapTimer.current);
      doLike(true);
      const p = e?.nativeEvent;
      const { width, height } = mediaSize.current;
      const xPct = p ? (p.locationX / Math.max(1, width)) * 100 : 50;
      const yPct = p ? (p.locationY / Math.max(1, height)) * 100 : 40;
      fireBurst(Math.min(96, Math.max(4, xPct)), Math.min(92, Math.max(8, yPct)));
      lastTap.current = 0;
      return;
    }
    lastTap.current = now;
    tapTimer.current = setTimeout(() => {
      if (hasVideo) setPaused((p) => !p);
    }, 260);
  };

  const toggleLike = () => doLike(!liked);

  const onShare = async () => {
    try {
      const result = await shareText(`${post.caption}\n\n— @${post.username} on GEM`);
      if (result === 'copied') toast('Copied to clipboard');
      else if (result === 'unavailable') toast('Sharing is not available here');
    } catch {
      toast('Could not share this post');
    }
  };

  const a = post.colors[0];
  const b = post.colors[1];
  const c = post.colors[2];

  return (
    <View style={[styles.slide, { height, backgroundColor: themeColors.bg }]}>
      <LinearGradient
        style={styles.media}
        colors={[a, c, b]}
        locations={[0, 0.55, 1]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          mediaSize.current = { width, height };
          setMediaW(width);
          setMediaH(height);
        }}
      >
        <View style={StyleSheet.absoluteFill}>
          <PostMedia
            post={post}
            active={active}
            paused={paused}
            shouldLoad={active || (preload ?? true)}
            mediaWidth={mediaW}
            mediaHeight={mediaH}
            videoAspectRatio={post.videoAspectRatio}
            headerBottom={headerBottom}
            cardHeight={cardHeight}
            muted={muted}
            onPress={onMediaPress}
          />
        </View>
        <LinearGradient
          pointerEvents="none"
          style={styles.tint}
          colors={[a, 'transparent', b]}
          locations={[0, 0.45, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <LinearGradient
          pointerEvents="none"
          style={styles.shade}
          colors={['rgba(0,0,0,0.40)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(11,8,12,0.92)']}
          locations={[0, 0.26, 0.58, 1]}
        />

        {!isCarousel ? (
          <Pressable style={StyleSheet.absoluteFill} onPress={(e) => onMediaPress(e)} />
        ) : null}

        <Animated.View
          style={[
            styles.burst,
            {
              left: `${burstPos.x}%`,
              top: `${burstPos.y}%`,
              opacity: burstOpacity,
              transform: [{ scale: burstScale }],
            },
          ]}
          pointerEvents="none"
        >
          <GemIcon filled size={110} />
        </Animated.View>
      </LinearGradient>

      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: CARD_LIFT,
          backgroundColor: mode === 'light' ? '#fff' : themeColors.bg,
        }}
      />

      <BlurView
        intensity={30}
        tint={mode === 'dark' ? 'dark' : 'light'}
        onLayout={(e) => setCardHeight(e.nativeEvent.layout.height)}
        style={[
          styles.card,
          expanded ? styles.cardOpen : styles.cardMin,
          {
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: CARD_LIFT,
            marginHorizontal: 0,
            marginTop: 0,
            marginBottom: 0,
            backgroundColor: themeColors.bgSoft,
            borderColor: themeColors.line,
          },
        ]}
      >
        <LinearGradient
          pointerEvents="none"
          style={StyleSheet.absoluteFill}
          colors={mode === 'dark' ? ['rgba(20,20,24,0.99)', 'rgba(11,11,14,0.99)'] : ['rgba(255,255,255,0.99)', 'rgba(244,246,247,0.99)']}
        />
        <View pointerEvents="none" style={styles.cardTopLine} />
        <Pressable
          onPress={() => setExpanded((e) => !e)}
          style={styles.grab}
          accessibilityRole="button"
          accessibilityLabel={expanded ? 'Collapse post details' : 'Expand post details'}
        />

        <View style={styles.acts}>
          <Pressable style={styles.act} onPress={toggleLike} hitSlop={6}>
            <Animated.View style={{ transform: [{ scale: likePop }] }}>
              <GemIcon filled={liked} color={themeColors.text} />
            </Animated.View>
            <Text style={[styles.actText, { color: themeColors.text }]}>{fmtCount(likes)}</Text>
          </Pressable>

          <Pressable style={styles.act} onPress={() => onOpenComments(post)} hitSlop={6}>
            <ChatIcon color={themeColors.text} />
            <Text style={[styles.actText, { color: themeColors.text }]}>{fmtCount(post.comments)}</Text>
          </Pressable>

          <Pressable style={styles.act} onPress={onShare} hitSlop={6}>
            <ShareIcon color={themeColors.text} />
            <Text style={[styles.actText, { color: themeColors.text }]}>{fmtCount(post.shares)}</Text>
          </Pressable>

          <Pressable
            style={styles.act}
            hitSlop={6}
            onPress={() => {
              setSaved((s) => {
                toast(!s ? 'Saved to your collection' : 'Removed from saved');
                return !s;
              });
            }}
          >
            <SaveIcon filled={saved} color={themeColors.text} />
            <Text style={[styles.actText, { color: themeColors.text }]}>Save</Text>
          </Pressable>
        </View>

        <View style={styles.who}>
          <View style={styles.avatarRing}>
            <View style={[styles.avatarInner, { backgroundColor: a, borderColor: themeColors.bgSoft }]}>
              <Text style={styles.avatarLetter}>{post.username[0]?.toUpperCase() ?? '?'}</Text>
            </View>
          </View>
          <View style={styles.whoMeta}>
            <Text style={[styles.username, { color: themeColors.text }]} numberOfLines={1}>
              @{post.username}
            </Text>
            <Text style={[styles.sub, { color: themeColors.textMuted }]}>{post.isLive ? 'Live now' : post.timeAgo}</Text>
          </View>
          <Pressable
            style={[styles.follow, following && styles.followOn, { backgroundColor: following ? themeColors.placeholder : themeColors.accent }]}
            onPress={() => {
              setFollowing((f) => {
                toast(!f ? `Following @${post.username}` : `Unfollowed @${post.username}`);
                return !f;
              });
            }}
          >
            <Text style={[styles.followText, following && styles.followTextOn, { color: following ? themeColors.textMuted : '#fff' }]}>
              {following ? 'Following' : 'Follow'}
            </Text>
          </Pressable>
        </View>

        {expanded ? (
          <ScrollView
            style={styles.body}
            contentContainerStyle={styles.bodyContent}
            showsVerticalScrollIndicator={false}
          >
            <Pressable
              onPress={() => {
                setExpanded(false);
                setCapOpen(false);
              }}
              style={styles.closeDetails}
              accessibilityRole="button"
              accessibilityLabel="Close post details"
            >
              <Text style={[styles.closeDetailsText, { color: themeColors.textMuted }]}>Close details</Text>
            </Pressable>
            <Pressable onPress={() => setCapOpen((o) => !o)}>
              <Text style={[styles.caption, { color: themeColors.text }]} numberOfLines={capOpen ? undefined : 3}>
                {post.caption}
              </Text>
            </Pressable>
            {post.caption.length > 80 && !capOpen ? (
              <Pressable onPress={() => setCapOpen(true)}>
                <Text style={[styles.more, { color: themeColors.accent }]}>more</Text>
              </Pressable>
            ) : capOpen ? (
              <Pressable onPress={() => setCapOpen(false)}>
                <Text style={[styles.more, { color: themeColors.accent }]}>less</Text>
              </Pressable>
            ) : null}

            {post.isLive ? (
              <View style={[styles.liveCard, { backgroundColor: themeColors.placeholder, borderColor: themeColors.line }]}>
                <View style={[styles.liveThumb, { backgroundColor: themeColors.bgSoft }]}>
                  <Text style={{ fontSize: 20 }}>🌸</Text>
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={[styles.liveCardTitle, { color: themeColors.text }]} numberOfLines={1}>
                    Live Room
                  </Text>
                  <Text style={styles.liveCardSub} numberOfLines={1}>
                    {post.watchers ?? '0'} watching now
                  </Text>
                </View>
                <Pressable style={styles.joinBtn} onPress={() => toast('Joining the live room…')}>
                  <Text style={styles.joinText}>Join</Text>
                </Pressable>
              </View>
            ) : null}
          </ScrollView>
        ) : (
          <Pressable style={styles.miniCap} onPress={() => setExpanded(true)}>
                  <Text style={[styles.miniCapText, { color: themeColors.textMuted }]} numberOfLines={1}>
              {post.caption}
            </Text>
            <Chevron color={themeColors.textFaint} />
          </Pressable>
        )}
      </BlurView>
    </View>
  );
}

export const PostSlide = memo(PostSlideImpl);

const styles = StyleSheet.create({
  slide: {
    width: '100%',
    backgroundColor: colors.bg,
  },
  media: {
    flex: 1,
    overflow: 'hidden',
  },
  tint: {
    ...ABS_FILL,
    opacity: 0.14,
  },
  shade: {
    ...ABS_FILL,
  },
  bufferWrap: {
    ...ABS_FILL,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  pauseWrap: {
    ...ABS_FILL,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  pauseCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: 'rgba(0,0,0,0.42)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textHero: {
    ...ABS_FILL,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 14,
  },
  textHeroBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.30)',
  },
  textHeroBadgeText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  textHeroBody: {
    color: '#fff',
    fontSize: 21,
    lineHeight: 31,
    fontWeight: '600',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  carousel: {
    flex: 1,
  },
  carouselImg: {
    width: '100%',
    height: '100%',
  },
  dots: {
    position: 'absolute',
    bottom: 32,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.40)',
  },
  dotOn: {
    backgroundColor: '#fff',
    width: 16,
  },
  counter: {
    position: 'absolute',
    bottom: 30,
    right: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  counterText: {
    color: '#fff',
    fontSize: 11.5,
    fontWeight: '700',
  },
  burst: {
    position: 'absolute',
    width: 110,
    height: 110,
    marginLeft: -55,
    marginTop: -55,
    zIndex: 7,
  },

  card: {
    marginHorizontal: 0,
    paddingHorizontal: 14,
    paddingTop: 4,
    paddingBottom: 10,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
    backgroundColor: '#121216',
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden',
  },
  cardMin: {
  },
  cardOpen: {
    maxHeight: 340,
  },
  cardTopLine: {
    position: 'absolute',
    top: 0,
    left: 18,
    right: 18,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.line,
  },
  grab: {
    alignSelf: 'center',
    height: 6,
    width: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  act: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderRadius: 14,
  },
  actText: {
    color: '#fff',
    fontSize: 12.5,
    fontWeight: '600',
  },
  who: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginTop: 6,
  },
  avatarRing: {
    width: 42,
    height: 42,
    borderRadius: 21,
    padding: 2,
    backgroundColor: colors.accent,
  },
  avatarInner: {
    flex: 1,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#141018',
  },
  avatarLetter: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
  },
  whoMeta: {
    flex: 1,
    minWidth: 0,
  },
  username: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  sub: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 1,
  },
  follow: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  followOn: {
    backgroundColor: '#fff',
  },
  followText: {
    color: '#fff',
    fontSize: 12.5,
    fontWeight: '700',
  },
  followTextOn: {
    color: '#111',
  },
  miniCap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  miniCapText: {
    flex: 1,
    color: 'rgba(255,255,255,0.82)',
    fontSize: 12.5,
    fontWeight: '500',
  },
  body: {
    marginTop: 8,
    flexGrow: 0,
  },
  bodyContent: {
    gap: 9,
    paddingBottom: 4,
  },
  caption: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 20,
  },
  closeDetails: {
    alignSelf: 'flex-end',
    paddingVertical: 4,
  },
  closeDetailsText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  more: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 4,
  },
  liveCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 18,
    backgroundColor: 'rgba(40,22,28,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  liveThumb: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveCardTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  liveCardSub: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  joinBtn: {
    backgroundColor: colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 12,
  },
  joinText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
});
