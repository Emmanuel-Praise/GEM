import React, { useEffect, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors } from '../theme/colors';

const NATIVE_DRIVER = Platform.OS !== 'web';

const DIAMOND = 'M60 6 L110 46 L60 114 L10 46 Z';
const FACETS = [
  // top belt line
  'M10 46 H110',
  // left facet
  'M60 6 L38 46 L60 114',
  // right facet
  'M60 6 L82 46 L60 114',
  // top inner
  'M38 46 L60 6 L82 46',
];

/**
 * The GEM loading animation: a ruby-cut gem slowly spinning with a breathing
 * glow, sitting on three bouncing dots — same vibe as TikTok's branded loader,
 * but unmistakably ours.
 */
export function LoadingGem({ size = 130 }: { size?: number }) {
  const [spin] = useState(() => new Animated.Value(0));
  const [glow] = useState(() => new Animated.Value(0.75));
  const [rise] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const s = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 3200,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: NATIVE_DRIVER,
      })
    );
    const g = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, {
          toValue: 1.06,
          duration: 850,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: NATIVE_DRIVER,
        }),
        Animated.timing(glow, {
          toValue: 0.75,
          duration: 850,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: NATIVE_DRIVER,
        }),
      ])
    );
    const r = Animated.loop(
      Animated.sequence([
        Animated.timing(rise, {
          toValue: 1.08,
          duration: 700,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: NATIVE_DRIVER,
        }),
        Animated.timing(rise, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: NATIVE_DRIVER,
        }),
      ])
    );
    s.start();
    g.start();
    r.start();
    return () => {
      s.stop();
      g.stop();
      r.stop();
    };
  }, [spin, glow, rise]);

  const spinDeg = spin.interpolate({ inputRange: [0, 1], outputRange: ['-8deg', '8deg'] });

  return (
    <View style={styles.root}>
      <Animated.View
        style={[
          styles.gemWrap,
          { transform: [{ rotate: spinDeg }, { scale: Animated.multiply(glow, rise) }] },
        ]}
      >
        <Svg width={size * 0.86} height={size * 0.86} viewBox="0 0 120 120" style={styles.svg}>
          <Path d={DIAMOND} fill="rgba(225,29,72,0.14)" stroke={colors.accent} strokeWidth={4} strokeLinejoin="round" />
          {FACETS.map((d) => (
            <Path
              key={d}
              d={d}
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth={2}
              strokeLinecap="round"
            />
          ))}
        </Svg>
      </Animated.View>
      <View style={styles.dots}>
        {[0, 1, 2].map((i) => (
          <Dot key={i} delay={i * 150} />
        ))}
      </View>
    </View>
  );
}

function Dot({ delay }: { delay: number }) {
  const [y] = useState(() => new Animated.Value(0));
  const [opacity] = useState(() => new Animated.Value(0.35));

  useEffect(() => {
    const anim = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(y, {
            toValue: -7,
            duration: 380,
            easing: Easing.out(Easing.quad),
            useNativeDriver: NATIVE_DRIVER,
          }),
          Animated.timing(y, {
            toValue: 0,
            duration: 380,
            easing: Easing.in(Easing.quad),
            useNativeDriver: NATIVE_DRIVER,
          }),
        ]),
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 1,
            duration: 380,
            easing: Easing.out(Easing.quad),
            useNativeDriver: NATIVE_DRIVER,
          }),
          Animated.timing(opacity, {
            toValue: 0.35,
            duration: 380,
            easing: Easing.in(Easing.quad),
            useNativeDriver: NATIVE_DRIVER,
          }),
        ]),
      ])
    );
    setTimeout(() => anim.start(), delay);
    return () => anim.stop();
  }, [y, opacity, delay]);

  return (
    <Animated.View
      style={[styles.dot, { opacity, transform: [{ translateY: y }] }]}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: 18,
  },
  gemWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 34,
    elevation: 10,
  },
  svg: {},
  dots: {
    flexDirection: 'row',
    gap: 10,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.accent,
  },
});
