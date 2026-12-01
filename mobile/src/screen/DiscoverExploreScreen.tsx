import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorPalette, NAV_HEIGHT } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';
import { useToast } from '../utils/Toast';

type RootTabs = {
  Home: undefined;
  Discover: undefined;
  Create: undefined;
  Market: undefined;
  Profile: undefined;
};

const COMMUNITIES = [
  {
    id: 'film-club',
    name: 'The Film Club',
    topic: 'Creative',
    description: 'For the scenes that stay with you after the credits.',
    members: '12.8k',
    prompt: 'Tonight: the best opening scene of all time?',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'makers-after-hours',
    name: 'Makers After Hours',
    topic: 'Creative',
    description: 'Share works in progress and little creative wins.',
    members: '8.4k',
    prompt: 'What are you making this week?',
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'good-gear',
    name: 'Good Gear, No Hype',
    topic: 'Tech',
    description: 'Honest recommendations for things worth keeping.',
    members: '6.1k',
    prompt: 'What do you use every single day?',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'slow-sunday',
    name: 'Slow Sunday Society',
    topic: 'Outdoors',
    description: 'Little walks, fresh air, and softer weekends.',
    members: '4.9k',
    prompt: 'Share a nearby place you love.',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=300&q=80',
  },
];

const PEOPLE = [
  {
    id: 'leo',
    name: 'Leo Chen',
    handle: '@leocreates',
    specialty: 'Audio and everyday tech',
    product: 'Studio Halo Headphones',
    price: '279 frs',
    portrait: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
    productImage: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=240&q=80',
  },
  {
    id: 'ava',
    name: 'Ava Brooks',
    handle: '@avabrooks',
    specialty: 'Personal style and vintage finds',
    product: 'Polarised Aviator',
    price: '94 frs',
    portrait: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
    productImage: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=240&q=80',
  },
  {
    id: 'riya',
    name: 'Riya Sen',
    handle: '@riya.studio',
    specialty: 'Thoughtful spaces and home objects',
    product: 'Lounge Chair 04',
    price: '540 frs',
    portrait: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=80',
    productImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=80',
  },
];

type DiscoveryEntry =
  | { kind: 'community'; key: string; data: (typeof COMMUNITIES)[number] }
  | { kind: 'person'; key: string; data: (typeof PEOPLE)[number] }
  | { kind: 'goods'; key: string; data: (typeof PEOPLE)[number] };

export default function DiscoverExploreScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<RootTabs>>();
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const { toast } = useToast();
  const styles = createStyles(colors);
  const [query, setQuery] = useState('');
  const [joined, setJoined] = useState<string[]>([]);
  const [followed, setFollowed] = useState<string[]>([]);
  const normalizedQuery = query.trim().toLowerCase();

  const communities = COMMUNITIES.filter((community) => (
    `${community.name} ${community.description} ${community.topic} ${community.prompt}`
      .toLowerCase()
      .includes(normalizedQuery)
  ));
  const people = PEOPLE.filter((person) => (
    `${person.name} ${person.handle} ${person.specialty} ${person.product}`
      .toLowerCase()
      .includes(normalizedQuery)
  ));
  const goods = PEOPLE.filter((person) => (
    `${person.product} ${person.name} ${person.specialty}`.toLowerCase().includes(normalizedQuery)
  ));

  const toggleId = (
    id: string,
    current: string[],
    update: React.Dispatch<React.SetStateAction<string[]>>,
    joinedMessage: string,
    leftMessage: string
  ) => {
    const isActive = current.includes(id);
    update((value) => isActive ? value.filter((item) => item !== id) : [...value, id]);
    toast(isActive ? leftMessage : joinedMessage);
  };

  const openMarket = () => navigation.navigate('Market');
  const featuredCommunity = communities.find((community) => community.id === 'film-club');
  const hasResults = communities.length + people.length + goods.length > 0;
  const mixedFeed: DiscoveryEntry[] = [];
  const feedLength = Math.max(communities.length, people.length, goods.length);
  for (let index = 0; index < feedLength; index += 1) {
    const community = communities[index];
    const person = people[index];
    const product = goods[index];
    if (community && community.id !== featuredCommunity?.id) {
      mixedFeed.push({ kind: 'community', key: `community-${community.id}`, data: community });
    }
    if (person) mixedFeed.push({ kind: 'person', key: `person-${person.id}`, data: person });
    if (product) mixedFeed.push({ kind: 'goods', key: `goods-${product.id}`, data: product });
  }

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 10 }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: NAV_HEIGHT + insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headingRow}>
          <View>
            <Text style={styles.eyebrow}>GEM / DISCOVER</Text>
            <Text style={styles.title}>Discover</Text>
          </View>
          <View style={styles.headingIcon}>
            <Ionicons name="compass-outline" size={21} color={colors.accent} />
          </View>
        </View>
        <Text style={styles.subtitle}>Good people, shared interests, and finds with a story.</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={colors.textFaint} />
          <TextInput
            accessibilityLabel="Search communities, people, and goods"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={Keyboard.dismiss}
            placeholder="Search communities, people, goods"
            placeholderTextColor={colors.textFaint}
            returnKeyType="search"
            style={styles.searchInput}
          />
          {query.length > 0 && (
            <Pressable accessibilityLabel="Clear search" onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.textFaint} />
            </Pressable>
          )}
        </View>

        {featuredCommunity && (
          <View style={styles.featured}>
            <ImageBackground source={{ uri: featuredCommunity.image }} style={styles.featuredImage} imageStyle={styles.featuredImageRadius}>
              <LinearGradient
                colors={['rgba(5,5,8,0.02)', 'rgba(5,5,8,0.78)']}
                locations={[0.22, 1]}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.featuredTop}>
                <Text style={styles.featuredTag}>COMMUNITY SPOTLIGHT</Text>
                <Ionicons name="chatbubbles" size={18} color="#fff" />
              </View>
              <View style={styles.featuredCopy}>
                <Text style={styles.featuredTitle}>{featuredCommunity.name}</Text>
                <Text style={styles.featuredPrompt} numberOfLines={1}>{featuredCommunity.prompt}</Text>
                <View style={styles.featuredBottom}>
                  <Text style={styles.featuredMembers}>{featuredCommunity.members} members</Text>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => toggleId(featuredCommunity.id, joined, setJoined, `Joined ${featuredCommunity.name}`, `Left ${featuredCommunity.name}`)}
                    style={styles.featuredJoin}
                  >
                    <Text style={styles.featuredJoinText}>{joined.includes(featuredCommunity.id) ? 'Joined' : 'Join'}</Text>
                    <Ionicons name={joined.includes(featuredCommunity.id) ? 'checkmark' : 'arrow-forward'} size={14} color={colors.bg} />
                  </Pressable>
                </View>
              </View>
            </ImageBackground>
          </View>
        )}

        <View style={styles.mixedFeed}>
          {mixedFeed.map((entry) => {
            if (entry.kind === 'community') {
              const isJoined = joined.includes(entry.data.id);
              return (
                <View key={entry.key} style={styles.communityCard}>
                  <ImageBackground source={{ uri: entry.data.image }} style={styles.communityBanner} imageStyle={styles.communityBannerRadius}>
                    <LinearGradient colors={['rgba(5,5,8,0.02)', 'rgba(5,5,8,0.74)']} locations={[0.2, 1]} style={StyleSheet.absoluteFill} />
                    <Text style={styles.communityTag}>{entry.data.topic.toUpperCase()}</Text>
                    <View style={styles.communityBannerCopy}>
                      <Text style={styles.communityName}>{entry.data.name}</Text>
                      <Text style={styles.communityPrompt} numberOfLines={1}>{entry.data.prompt}</Text>
                    </View>
                  </ImageBackground>
                  <View style={styles.communityFooter}>
                    <Text style={styles.members}>{entry.data.members} members</Text>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${isJoined ? 'Leave' : 'Join'} ${entry.data.name}`}
                      onPress={() => toggleId(entry.data.id, joined, setJoined, `Joined ${entry.data.name}`, `Left ${entry.data.name}`)}
                      style={[styles.communityJoin, isJoined && styles.communityJoinMuted]}
                    >
                      <Ionicons name={isJoined ? 'checkmark' : 'add'} size={16} color={isJoined ? colors.textMuted : '#fff'} />
                      <Text style={[styles.communityJoinText, isJoined && styles.followTextOn]}>{isJoined ? 'Joined' : 'Join conversation'}</Text>
                    </Pressable>
                  </View>
                </View>
              );
            }

            if (entry.kind === 'person') {
              const isFollowed = followed.includes(entry.data.id);
              return (
                <View key={entry.key} style={styles.personCard}>
                  <View style={styles.personHeader}>
                    <Image source={{ uri: entry.data.portrait }} style={styles.avatar} />
                    <View style={styles.feedCopy}>
                      <Text style={styles.entryKind}>GOOD PEOPLE, GOOD TASTE</Text>
                      <Text style={styles.personName}>{entry.data.name}</Text>
                      <Text style={styles.handle}>{entry.data.handle}</Text>
                    </View>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${isFollowed ? 'Unfollow' : 'Follow'} ${entry.data.name}`}
                      onPress={() => toggleId(entry.data.id, followed, setFollowed, `Following ${entry.data.name}`, `Unfollowed ${entry.data.name}`)}
                      style={[styles.followButton, isFollowed && styles.followButtonOn]}
                    >
                      <Text style={[styles.followText, isFollowed && styles.followTextOn]}>{isFollowed ? 'Following' : 'Follow'}</Text>
                    </Pressable>
                  </View>
                  <View style={styles.personInterest}>
                    <Image source={{ uri: entry.data.productImage }} style={styles.personProductImage} />
                    <View style={styles.personOfferCopy}>
                      <Text style={styles.personOfferLabel}>LIKES / SELLS</Text>
                      <Text style={styles.personOfferTitle} numberOfLines={1}>{entry.data.product}</Text>
                      <Text style={styles.personOfferSub} numberOfLines={1}>{entry.data.specialty}</Text>
                    </View>
                    <Text style={styles.personOfferPrice}>{entry.data.price}</Text>
                  </View>
                </View>
              );
            }

            return (
              <Pressable key={entry.key} onPress={openMarket} style={styles.goodsCard} accessibilityRole="button" accessibilityLabel={`Browse ${entry.data.product} by ${entry.data.name}`}>
                <Image source={{ uri: entry.data.productImage }} style={styles.goodsImage} />
                <View style={styles.goodsDetails}>
                  <Text style={styles.entryKind}>VENDOR PICK · {entry.data.name.toUpperCase()}</Text>
                  <Text style={styles.goodsName} numberOfLines={2}>{entry.data.product}</Text>
                  <View style={styles.goodsBottom}>
                    <Text style={styles.productPrice}>{entry.data.price}</Text>
                    <View style={styles.marketLink}>
                      <Text style={styles.marketLinkText}>View find</Text>
                      <Ionicons name="arrow-forward" size={14} color={colors.accent} />
                    </View>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>

        {!hasResults && (
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={24} color={colors.textFaint} />
            <Text style={styles.emptyTitle}>Nothing found</Text>
            <Text style={styles.emptyText}>Try a different search or category.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.bg },
    content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 18 },
    headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    eyebrow: { color: colors.accent, fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 5 },
    title: { color: colors.text, fontSize: 27, fontWeight: '800' },
    headingIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accentDim },
    subtitle: { color: colors.textMuted, fontSize: 12, marginTop: 4, marginBottom: 17 },
    searchBox: { minHeight: 46, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 12, marginBottom: 14, borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, backgroundColor: colors.placeholder },
    searchInput: { flex: 1, paddingVertical: 10, color: colors.text, fontSize: 13 },
    featured: { height: 212, overflow: 'hidden', borderRadius: 14, backgroundColor: colors.placeholder, marginBottom: 22 },
    featuredImage: { flex: 1, justifyContent: 'space-between', padding: 14 },
    featuredImageRadius: { borderRadius: 14 },
    featuredTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    featuredTag: { color: '#fff', fontSize: 9, fontWeight: '800', letterSpacing: 1, paddingHorizontal: 9, paddingVertical: 6, overflow: 'hidden', borderRadius: 14, backgroundColor: 'rgba(0,0,0,0.42)' },
    featuredCopy: { gap: 5 },
    featuredTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
    featuredPrompt: { color: 'rgba(255,255,255,0.82)', fontSize: 11 },
    featuredBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
    featuredMembers: { color: 'rgba(255,255,255,0.84)', fontSize: 10, fontWeight: '600' },
    featuredJoin: { minHeight: 32, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, borderRadius: 17, backgroundColor: colors.text },
    featuredJoinText: { color: colors.bg, fontSize: 11, fontWeight: '800' },
    mixedFeed: { gap: 13, marginTop: 3 },
    communityCard: { overflow: 'hidden', borderRadius: 12, backgroundColor: colors.bgSoft, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line },
    communityBanner: { height: 136, justifyContent: 'space-between', padding: 12, backgroundColor: colors.placeholder },
    communityBannerRadius: { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
    communityTag: { alignSelf: 'flex-start', color: '#fff', fontSize: 8, fontWeight: '800', letterSpacing: 0.8, paddingHorizontal: 8, paddingVertical: 5, overflow: 'hidden', borderRadius: 12, backgroundColor: 'rgba(0,0,0,0.5)' },
    communityBannerCopy: { gap: 4 },
    communityName: { color: '#fff', fontSize: 17, fontWeight: '800' },
    communityPrompt: { color: 'rgba(255,255,255,0.86)', fontSize: 10, lineHeight: 15 },
    communityFooter: { minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingHorizontal: 12, paddingVertical: 8 },
    members: { color: colors.textFaint, fontSize: 10 },
    communityJoin: { minHeight: 31, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingHorizontal: 10, borderRadius: 16, backgroundColor: colors.accent },
    communityJoinMuted: { backgroundColor: colors.placeholder, borderWidth: 1, borderColor: colors.line },
    communityJoinText: { color: '#fff', fontSize: 10, fontWeight: '800' },
    personCard: { padding: 13, borderRadius: 12, backgroundColor: colors.bgSoft, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line },
    personHeader: { flexDirection: 'row', alignItems: 'center', gap: 11 },
    personInterest: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 11, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
    personProductImage: { width: 52, height: 52, borderRadius: 8, backgroundColor: colors.placeholder },
    personOfferCopy: { flex: 1, minWidth: 0 },
    personOfferLabel: { color: colors.accent, fontSize: 8, fontWeight: '800', letterSpacing: 0.6, marginBottom: 3 },
    personOfferTitle: { color: colors.text, fontSize: 11, fontWeight: '700' },
    personOfferSub: { color: colors.textFaint, fontSize: 9, marginTop: 3 },
    personOfferPrice: { color: colors.accent, fontSize: 10, fontWeight: '800' },
    goodsCard: { minHeight: 116, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 9, borderRadius: 12, backgroundColor: colors.bgSoft, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line },
    goodsImage: { width: 104, height: 98, borderRadius: 9, backgroundColor: colors.placeholder },
    goodsDetails: { flex: 1, minWidth: 0, paddingVertical: 3 },
    goodsName: { color: colors.text, fontSize: 14, lineHeight: 18, fontWeight: '800', marginTop: 4 },
    goodsBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
    marketLink: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    marketLinkText: { color: colors.accent, fontSize: 10, fontWeight: '700' },
    feedCopy: { flex: 1, minWidth: 0 },
    entryKind: { color: colors.accent, fontSize: 8, fontWeight: '800', letterSpacing: 0.8 },
    feedDescription: { color: colors.textMuted, fontSize: 11, lineHeight: 15, marginTop: 4 },
    avatar: { width: 54, height: 54, borderRadius: 27, backgroundColor: colors.placeholder },
    personName: { color: colors.text, fontSize: 15, fontWeight: '800', marginTop: 2 },
    handle: { color: colors.textFaint, fontSize: 10, marginTop: 2 },
    followButton: { minHeight: 31, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 11, borderRadius: 16, backgroundColor: colors.accent },
    followButtonOn: { backgroundColor: colors.placeholder },
    followText: { color: '#fff', fontSize: 10, fontWeight: '800' },
    followTextOn: { color: colors.textMuted },
    productPrice: { color: colors.accent, fontSize: 13, fontWeight: '800' },
    empty: { minHeight: 150, alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 10, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, backgroundColor: colors.bgSoft },
    emptyTitle: { color: colors.text, fontSize: 14, fontWeight: '800' },
    emptyText: { color: colors.textFaint, fontSize: 11 },
  });
}