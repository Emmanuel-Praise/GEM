import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorPalette, NAV_HEIGHT } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';

const LABELS: Record<string, string> = {
  Home: 'Home',
  Discover: 'Discover',
  Create: '',
  Market: 'Market',
  Profile: 'Profile',
};

// [activeIcon, inactiveIcon] per tab name
type IconName = ComponentProps<typeof Ionicons>['name'];
const ICONS: Record<string, [IconName, IconName]> = {
  Home: ['home', 'home-outline'],
  Discover: ['compass', 'compass-outline'],
  Market: ['storefront', 'storefront-outline'],
  Profile: ['person', 'person-outline'],
};

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const bottomPad = Math.max(insets.bottom, 0);

  return (
    <View
      style={[styles.wrap, { height: NAV_HEIGHT + bottomPad, paddingBottom: bottomPad }]}
    >
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const isCreate = route.name === 'Create';
          const label = LABELS[route.name] ?? route.name;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          if (isCreate) {
            return (
              <Pressable
                key={route.key}
                style={styles.createSlot}
                onPress={onPress}
                accessibilityRole="button"
                accessibilityLabel="Create"
              >
                <View style={styles.plus}>
                  <Ionicons name="add" size={30} color="#fff" style={styles.plusGlyph} />
                </View>
              </Pressable>
            );
          }

          return (
            <Pressable
              key={route.key}
              style={styles.tab}
              onPress={onPress}
              accessibilityRole="button"
              accessibilityState={focused ? { selected: true } : {}}
              accessibilityLabel={label}
            >
              <Ionicons
                name={ICONS[route.name]?.[focused ? 0 : 1] as IconName | undefined}
                size={22}
                color={focused ? colors.navActive : colors.textMuted}
              />
              <Text style={[styles.label, focused && styles.labelActive]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    backgroundColor: colors.navBg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
  },
  row: {
    width: '100%',
    maxWidth: 560,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 8,
  },
  label: {
    color: colors.textMuted,
    fontSize: 10.5,
    fontWeight: '600',
  },
  labelActive: {
    color: colors.navActive,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.navActive,
  },
  dotSpacer: {
    width: 4,
    height: 4,
  },
  createSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 8,
  },
  plusGlyph: {
    marginTop: 1,
  },
  });
}
