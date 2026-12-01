import React, { useMemo, useState } from 'react';
import {
  ImageBackground,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorPalette, NAV_HEIGHT, ThemeMode } from '../theme/colors';
import { useAppTheme } from '../theme/AppTheme';
import { useToast } from '../utils/Toast';

type Product = {
  id: string;
  category: string;
  brand: string;
  name: string;
  price: number;
  was?: number;
  badge?: string;
  image: string;
  seller: string;
  description: string;
  rating: string;
  shipping: string;
};

const PRODUCTS: Product[] = [
  {
    id: 'p1', category: 'Sneakers', brand: 'NOCTURNE', name: 'Aero Runner Low 01', price: 168, was: 240, badge: 'HOT',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85',
    seller: 'Nocturne Official', description: 'A bone-white knit runner with a sculpted foam sole. A fresh take on an everyday classic, released in limited numbers.', rating: '4.8', shipping: 'Ships in 24 h',
  },
  {
    id: 'p2', category: 'Tech', brand: 'HALLOW AUDIO', name: 'Studio Halo Headphones', price: 279, was: 349, badge: 'NEW',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=85',
    seller: 'Hallow Audio', description: 'Closed-back headphones with a considered aluminium frame, soft memory foam cups, and a sound made for long listening sessions.', rating: '4.9', shipping: 'Ships in 48 h',
  },
  {
    id: 'p3', category: 'Tech', brand: 'MERIDIAN', name: 'Chrono Field Watch', price: 215,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85',
    seller: 'Meridian Studio', description: 'A quiet field watch with a brushed steel case, sapphire crystal, and a clear, easy-to-read dial.', rating: '4.7', shipping: 'Ships in 24 h',
  },
  {
    id: 'p4', category: 'Wear', brand: 'STILL WATER', name: 'Polarised Aviator', price: 94, was: 140, badge: '-33%',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=85',
    seller: 'Still Water Co.', description: 'Lightweight frames with polarised lenses. Made for long horizons and even longer afternoons.', rating: '4.6', shipping: 'Ships in 72 h',
  },
  {
    id: 'p5', category: 'Tech', brand: 'LUMA', name: 'Pocket Frame Camera', price: 389, badge: 'NEW',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=85',
    seller: 'Luma Lab', description: 'A compact camera with a bright fixed lens and film-inspired colour, ready to go wherever the day takes you.', rating: '4.9', shipping: 'Ships in 24 h',
  },
  {
    id: 'p6', category: 'Wear', brand: 'NORTHBOUND', name: 'Shell Jacket 02', price: 198, was: 260, badge: 'HOT',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85',
    seller: 'Northbound', description: 'A weather-ready shell with a storm hood, sealed seams, and a relaxed shape for everyday layering.', rating: '4.5', shipping: 'Ships in 48 h',
  },
  {
    id: 'p7', category: 'Beauty', brand: 'ATELIER 09', name: 'Ember Eau de Parfum', price: 126, badge: 'NEW',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85',
    seller: 'Atelier 09', description: 'A warm blend of smoked cedar, black pepper, and dry amber, bottled in small batches.', rating: '4.8', shipping: 'Ships in 72 h',
  },
  {
    id: 'p8', category: 'Home', brand: 'FORMA', name: 'Lounge Chair 04', price: 540, was: 690, badge: '-22%',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85',
    seller: 'Forma Studio', description: 'A sculptural lounge chair with soft upholstery and an easy, lived-in feel for a favourite corner of home.', rating: '4.7', shipping: 'Ships in 5 days',
  },
  {
    id: 'p9', category: 'Wear', brand: 'CARRY CO.', name: 'Everyday Tote', price: 132,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85',
    seller: 'Carry Co.', description: 'A sturdy everyday tote with a roomy main compartment and considered details for all the little things.', rating: '4.6', shipping: 'Ships in 48 h',
  },
  {
    id: 'p10', category: 'Sneakers', brand: 'DECK', name: 'Boulevard Deck 8.0', price: 88, was: 120, badge: 'HOT',
    image: 'https://images.unsplash.com/photo-1547447134-cd3f5c716030?auto=format&fit=crop&w=900&q=85',
    seller: 'Deck Supply', description: 'A classic street deck with a crisp graphic and a durable maple build, ready for the next ride.', rating: '4.4', shipping: 'Ships in 48 h',
  },
];

const CATEGORIES = ['For you', 'Sneakers', 'Tech', 'Wear', 'Beauty', 'Home'];
const money = (amount: number) => `${amount.toLocaleString('en-US')} frs`;

function ProductImage({ product, featured = false, styles, mode }: { product: Product; featured?: boolean; styles: ReturnType<typeof createStyles>; mode: ThemeMode }) {
  return (
    <ImageBackground
      source={{ uri: product.image }}
      // Product photography should show the complete item. The card's dark
      // surface fills the extra space around portrait or landscape images.
      resizeMode="contain"
      style={featured ? styles.featureImage : styles.cardImage}
      imageStyle={featured ? { borderRadius: 22 } : { borderRadius: 18 }}
    >
      <LinearGradient
        colors={mode === 'dark'
          ? (featured ? ['rgba(7,3,4,0.04)', 'rgba(7,3,4,0.12)', 'rgba(7,3,4,0.94)'] : ['rgba(7,3,4,0.02)', 'rgba(7,3,4,0.14)', 'rgba(7,3,4,0.90)'])
          : (featured ? ['rgba(255,255,255,0)', 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.98)'] : ['rgba(255,255,255,0)', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.97)'])}
        locations={[0, 0.44, 1]}
        style={StyleSheet.absoluteFill}
      />
      {product.badge ? (
        <View style={[styles.badge, product.badge === 'NEW' && styles.badgeNew, product.badge.startsWith('-') && styles.badgeSale]}>
          <Text style={[styles.badgeText, product.badge === 'NEW' && styles.badgeTextNew]}>{product.badge}</Text>
        </View>
      ) : null}
    </ImageBackground>
  );
}

export default function MarketScreen() {
  const insets = useSafeAreaInsets();
  const { colors, mode } = useAppTheme();
  const styles = createStyles(colors, mode);
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('For you');
  const [saved, setSaved] = useState<string[]>([]);
  const [bag, setBag] = useState<Record<string, number>>({});
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = category === 'For you' || product.category === category;
      const matchesQuery = !normalizedQuery || `${product.name} ${product.brand} ${product.category} ${product.seller}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const bagCount = Object.values(bag).reduce((total, quantity) => total + quantity, 0);
  const bagItems = Object.entries(bag).filter(([, quantity]) => quantity > 0);
  const bagTotal = bagItems.reduce((total, [id, quantity]) => total + (PRODUCTS.find((product) => product.id === id)?.price ?? 0) * quantity, 0);

  const toggleSaved = (product: Product) => {
    const alreadySaved = saved.includes(product.id);
    setSaved((current) => alreadySaved ? current.filter((id) => id !== product.id) : [...current, product.id]);
    toast(alreadySaved ? 'Removed from saved items' : 'Saved for later');
  };

  const addToBag = (product: Product) => {
    setBag((current) => ({ ...current, [product.id]: (current[product.id] ?? 0) + 1 }));
    toast(`${product.name} added to your bag`);
  };

  const renderProductCard = (product: Product) => {
    const isSaved = saved.includes(product.id);
    return (
      <Pressable
        key={product.id}
        style={styles.productCard}
        onPress={() => setSelectedProduct(product)}
        accessibilityRole="button"
        accessibilityLabel={`${product.name}, ${money(product.price)}`}
      >
        <ProductImage product={product} styles={styles} mode={mode} />
        <Pressable
          style={styles.saveButton}
          onPress={(event) => { event.stopPropagation(); toggleSaved(product); }}
          accessibilityRole="button"
          accessibilityLabel={isSaved ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
          accessibilityState={{ selected: isSaved }}
          hitSlop={6}
        >
          <Ionicons name={isSaved ? 'heart' : 'heart-outline'} size={17} color={isSaved ? colors.like : '#fff'} />
        </Pressable>
        <View style={styles.productInfo}>
          <Text style={styles.brand} numberOfLines={1}>{product.brand}</Text>
          <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
          <View style={styles.productFooter}>
            <View style={styles.priceLine}>
              <Text style={styles.price}>{money(product.price)}</Text>
              {product.was ? <Text style={styles.oldPrice}>{money(product.was)}</Text> : null}
            </View>
            <Pressable
              style={styles.quickAdd}
              onPress={(event) => { event.stopPropagation(); addToBag(product); }}
              accessibilityRole="button"
              accessibilityLabel={`Add ${product.name} to bag`}
              hitSlop={6}
            >
              <Ionicons name="add" size={19} color="#14090a" />
            </Pressable>
          </View>
        </View>
      </Pressable>
    );
  };

  const featuredProduct = filteredProducts[0];
  const remainingProducts = filteredProducts.slice(1);

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: NAV_HEIGHT + insets.bottom + 30 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topline}>
          <View style={styles.kickerWrap}>
            <View style={styles.kickerGem} />
            <Text style={styles.kicker}>THE GEM MARKET</Text>
          </View>
          <Pressable
            style={styles.bagButton}
            onPress={() => setBagOpen(true)}
            accessibilityRole="button"
            accessibilityLabel={`Shopping bag, ${bagCount} items`}
          >
            <Ionicons name="bag-handle-outline" size={19} color={colors.text} />
            <Text style={styles.bagLabel}>Bag</Text>
            {bagCount > 0 ? <View style={styles.bagBadge}><Text style={styles.bagBadgeText}>{bagCount}</Text></View> : null}
          </Pressable>
        </View>

        <Text style={styles.title}>Find your next gem.</Text>
        <Text style={styles.subtitle}>Independent finds, picked with care.</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={19} color={colors.textFaint} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search finds..."
            placeholderTextColor={colors.textFaint}
            style={styles.searchInput}
            returnKeyType="search"
            accessibilityLabel="Search Market finds"
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery('')} accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.textFaint} />
            </Pressable>
          ) : null}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <Pressable
                key={item}
                style={[styles.categoryChip, active && styles.categoryChipActive]}
                onPress={() => setCategory(item)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
              >
                <Text style={[styles.categoryText, active && styles.categoryTextActive]}>{item}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>{query || category !== 'For you' ? 'Your finds' : 'Picked for you'}</Text>
            <Text style={styles.sectionMeta}>{filteredProducts.length} finds</Text>
          </View>
          <View style={styles.curatedMark}><Ionicons name="sparkles" size={14} color={colors.navActive} /><Text style={styles.curatedText}>CURATED</Text></View>
        </View>

        {featuredProduct ? (
          <>
            <Pressable
              style={styles.featuredCard}
              onPress={() => setSelectedProduct(featuredProduct)}
              accessibilityRole="button"
              accessibilityLabel={`Featured: ${featuredProduct.name}, ${money(featuredProduct.price)}`}
            >
              <ProductImage product={featuredProduct} featured styles={styles} mode={mode} />
              <Pressable
                style={styles.featuredSave}
                onPress={(event) => { event.stopPropagation(); toggleSaved(featuredProduct); }}
                accessibilityRole="button"
                accessibilityLabel={saved.includes(featuredProduct.id) ? 'Remove featured item from saved' : 'Save featured item'}
                hitSlop={6}
              >
                <Ionicons name={saved.includes(featuredProduct.id) ? 'heart' : 'heart-outline'} size={18} color={saved.includes(featuredProduct.id) ? colors.like : '#fff'} />
              </Pressable>
              <View style={styles.featuredInfo}>
                <Text style={styles.featuredBrand}>{featuredProduct.brand}  ·  FEATURED FIND</Text>
                <Text style={styles.featuredName} numberOfLines={1}>{featuredProduct.name}</Text>
                <View style={styles.featuredBottom}>
                  <View style={styles.featuredPriceLine}>
                    <Text style={styles.featuredPrice}>{money(featuredProduct.price)}</Text>
                    {featuredProduct.was ? <Text style={styles.featuredOldPrice}>{money(featuredProduct.was)}</Text> : null}
                  </View>
                  <Pressable
                    style={styles.featuredAdd}
                    onPress={(event) => { event.stopPropagation(); addToBag(featuredProduct); }}
                    accessibilityRole="button"
                    accessibilityLabel={`Add ${featuredProduct.name} to bag`}
                    hitSlop={6}
                  >
                    <Ionicons name="add" size={21} color="#16090a" />
                    <Text style={styles.featuredAddText}>Add to bag</Text>
                  </Pressable>
                </View>
              </View>
            </Pressable>
            {remainingProducts.length > 0 ? <View style={styles.productGrid}>{remainingProducts.map(renderProductCard)}</View> : null}
          </>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}><Ionicons name="search-outline" size={24} color={colors.navActive} /></View>
            <Text style={styles.emptyTitle}>No finds this time</Text>
            <Text style={styles.emptyBody}>Try another search or browse a different category.</Text>
            <Pressable style={styles.clearButton} onPress={() => { setQuery(''); setCategory('For you'); }}>
              <Text style={styles.clearButtonText}>Clear filters</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>

      <Modal visible={Boolean(selectedProduct)} animationType="slide" onRequestClose={() => setSelectedProduct(null)}>
        {selectedProduct ? (
          <View style={styles.modalScreen}>
            <View style={[styles.modalHeader, { paddingTop: insets.top + 10 }]}>
              <Pressable style={styles.modalIconButton} onPress={() => setSelectedProduct(null)} accessibilityRole="button" accessibilityLabel="Close product details">
                <Ionicons name="arrow-back" size={20} color={colors.text} />
              </Pressable>
              <Text style={styles.modalHeaderTitle}>THE FIND</Text>
              <Pressable style={styles.modalIconButton} onPress={() => toggleSaved(selectedProduct)} accessibilityRole="button" accessibilityLabel="Save this product">
                <Ionicons name={saved.includes(selectedProduct.id) ? 'heart' : 'heart-outline'} size={20} color={saved.includes(selectedProduct.id) ? colors.like : '#fff'} />
              </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.detailContent, { paddingBottom: insets.bottom + 110 }]}>
              <View style={styles.detailImageWrap}><ProductImage product={selectedProduct} featured styles={styles} mode={mode} /></View>
              <Text style={styles.detailBrand}>{selectedProduct.brand}</Text>
              <Text style={styles.detailName}>{selectedProduct.name}</Text>
              <View style={styles.detailPriceLine}>
                <Text style={styles.detailPrice}>{money(selectedProduct.price)}</Text>
                {selectedProduct.was ? <Text style={styles.detailOldPrice}>{money(selectedProduct.was)}</Text> : null}
              </View>
              <Text style={styles.detailDescription}>{selectedProduct.description}</Text>
              <View style={styles.sellerCard}>
                <View style={styles.sellerAvatar}><Text style={styles.sellerAvatarText}>{selectedProduct.seller.charAt(0)}</Text></View>
                <View style={styles.sellerInfo}>
                  <Text style={styles.sellerLabel}>SOLD BY</Text>
                  <Text style={styles.sellerName}>{selectedProduct.seller}</Text>
                </View>
                <View style={styles.ratingPill}><Ionicons name="star" size={13} color="#ffc15c" /><Text style={styles.ratingText}>{selectedProduct.rating}</Text></View>
              </View>
              <View style={styles.shippingRow}><Ionicons name="cube-outline" size={17} color={colors.textMuted} /><Text style={styles.shippingText}>{selectedProduct.shipping} · Carefully packed</Text></View>
            </ScrollView>
            <View style={[styles.detailDock, { paddingBottom: Math.max(insets.bottom, 14) }]}>
              <View><Text style={styles.dockLabel}>YOUR TOTAL</Text><Text style={styles.dockPrice}>{money(selectedProduct.price)}</Text></View>
              <Pressable style={styles.addButton} onPress={() => { addToBag(selectedProduct); setSelectedProduct(null); }} accessibilityRole="button">
                <Ionicons name="bag-add-outline" size={18} color="#fff" /><Text style={styles.addButtonText}>Add to bag</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
      </Modal>

      <Modal visible={bagOpen} animationType="slide" transparent onRequestClose={() => setBagOpen(false)}>
        <View style={styles.bagOverlay}>
          <Pressable style={styles.bagBackdrop} onPress={() => setBagOpen(false)} accessibilityLabel="Close bag" />
          <View style={[styles.bagSheet, { paddingBottom: Math.max(insets.bottom, 18) }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.bagSheetHeading}>
              <View><Text style={styles.bagSheetTitle}>Your bag</Text><Text style={styles.bagSheetSubtitle}>{bagCount} {bagCount === 1 ? 'good find' : 'good finds'}</Text></View>
              <Pressable style={styles.modalIconButton} onPress={() => setBagOpen(false)} accessibilityRole="button" accessibilityLabel="Close bag"><Ionicons name="close" size={20} color={colors.text} /></Pressable>
            </View>
            {bagItems.length === 0 ? (
              <View style={styles.bagEmpty}>
                <View style={styles.emptyIcon}><Ionicons name="bag-handle-outline" size={23} color={colors.navActive} /></View>
                <Text style={styles.emptyTitle}>Your bag is taking a breather</Text>
                <Text style={styles.emptyBody}>When something catches your eye, it’ll be waiting here.</Text>
                <Pressable style={styles.clearButton} onPress={() => setBagOpen(false)}><Text style={styles.clearButtonText}>Keep exploring</Text></Pressable>
              </View>
            ) : (
              <>
                <ScrollView style={styles.bagList} showsVerticalScrollIndicator={false}>
                  {bagItems.map(([id, quantity]) => {
                    const product = PRODUCTS.find((item) => item.id === id);
                    if (!product) return null;
                    return (
                      <View key={id} style={styles.bagItem}>
                        <ImageBackground source={{ uri: product.image }} style={styles.bagItemImage} imageStyle={{ borderRadius: 13 }} />
                        <View style={styles.bagItemInfo}>
                          <Text style={styles.brand}>{product.brand}</Text>
                          <Text style={styles.bagItemName} numberOfLines={2}>{product.name}</Text>
                          <Text style={styles.bagItemPrice}>{money(product.price)}  ·  Qty {quantity}</Text>
                        </View>
                        <Pressable onPress={() => setBag((current) => { const next = { ...current }; if (quantity <= 1) delete next[id]; else next[id] = quantity - 1; return next; })} accessibilityRole="button" accessibilityLabel={`Remove one ${product.name} from bag`} hitSlop={8}>
                          <Ionicons name="remove-circle-outline" size={22} color={colors.textFaint} />
                        </Pressable>
                      </View>
                    );
                  })}
                </ScrollView>
                <View style={styles.bagTotalRow}><Text style={styles.bagTotalLabel}>Subtotal</Text><Text style={styles.bagTotalPrice}>{money(bagTotal)}</Text></View>
                <Pressable style={styles.checkoutButton} onPress={() => toast('Checkout is coming soon')}><Text style={styles.checkoutText}>Continue to checkout</Text><Ionicons name="arrow-forward" size={18} color="#fff" /></Pressable>
                <Text style={styles.checkoutNote}>A little more good stuff, coming soon.</Text>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

function createStyles(colors: ColorPalette, mode: ThemeMode) {
  return StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 16 },
  topline: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 17 },
  kickerWrap: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  kickerGem: { width: 10, height: 10, borderRadius: 3, backgroundColor: '#d74750', transform: [{ rotate: '45deg' }], shadowColor: '#d74750', shadowOpacity: 0.6, shadowRadius: 9 },
  kicker: { color: colors.textFaint, fontSize: 9, fontWeight: '900', letterSpacing: 2.2 },
  bagButton: { minHeight: 38, flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 12, borderRadius: 13, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, backgroundColor: colors.bgSoft },
  bagLabel: { color: colors.text, fontSize: 12, fontWeight: '700' },
  bagBadge: { minWidth: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, marginLeft: 1, backgroundColor: colors.accent },
  bagBadgeText: { color: '#fff', fontSize: 10, fontWeight: '900' },
  title: { color: colors.text, fontSize: 35, lineHeight: 38, fontWeight: '900', letterSpacing: -1.5 },
  subtitle: { color: colors.textMuted, fontSize: 13.5, lineHeight: 20, marginTop: 8, marginBottom: 19, maxWidth: 330 },
  searchBox: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, borderRadius: 15, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, backgroundColor: colors.placeholder },
  searchInput: { flex: 1, color: colors.text, fontSize: 13.5, paddingVertical: 11 },
  categories: { gap: 8, paddingTop: 15, paddingBottom: 22 },
  categoryChip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, backgroundColor: colors.placeholder },
  categoryChipActive: { borderColor: colors.accent, backgroundColor: colors.accentDim },
  categoryText: { color: colors.textMuted, fontSize: 12, fontWeight: '700' },
  categoryTextActive: { color: colors.text },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  sectionTitle: { color: colors.text, fontSize: 20, lineHeight: 25, fontWeight: '800', letterSpacing: -0.5 },
  sectionMeta: { color: colors.textFaint, fontSize: 11.5, marginTop: 2 },
  curatedMark: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 999, backgroundColor: 'rgba(168,50,64,0.13)' },
  curatedText: { color: colors.navActive, fontSize: 8, fontWeight: '900', letterSpacing: 1.15 },
  featuredCard: { height: 235, borderRadius: 22, overflow: 'hidden', backgroundColor: colors.bgSoft, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, marginBottom: 12, shadowColor: '#a83240', shadowOpacity: 0.12, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, elevation: 4 },
  featureImage: { flex: 1, justifyContent: 'flex-end' },
  badge: { position: 'absolute', top: 12, left: 12, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 6, backgroundColor: '#d6384a', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(255,255,255,0.22)' },
  badgeNew: { backgroundColor: '#fff' },
  badgeSale: { backgroundColor: 'rgba(12,4,5,0.8)', borderColor: 'rgba(255,116,122,0.65)' },
  badgeText: { color: '#fff', fontSize: 8, fontWeight: '900', letterSpacing: 1.15 },
  badgeTextNew: { color: '#1a0b0d' },
  featuredSave: { position: 'absolute', top: 11, right: 11, width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(7,3,4,0.56)', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(255,255,255,0.18)' },
  featuredInfo: { paddingHorizontal: 15, paddingBottom: 14 },
  featuredBrand: { color: mode === 'dark' ? 'rgba(255,255,255,0.72)' : colors.textMuted, fontSize: 8, fontWeight: '900', letterSpacing: 1.7, marginBottom: 5 },
  featuredName: { color: mode === 'dark' ? '#fff' : colors.text, fontSize: 18, fontWeight: '800', letterSpacing: -0.35, marginBottom: 10 },
  featuredBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  featuredPriceLine: { flexDirection: 'row', alignItems: 'baseline', gap: 7 },
  featuredPrice: { color: mode === 'dark' ? '#fff' : colors.text, fontSize: 15, fontWeight: '900' },
  featuredOldPrice: { color: mode === 'dark' ? 'rgba(255,255,255,0.52)' : colors.textFaint, fontSize: 10, textDecorationLine: 'line-through' },
  featuredAdd: { height: 36, flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, borderRadius: 12, backgroundColor: '#fff' },
  featuredAddText: { color: '#190b0d', fontSize: 10.5, fontWeight: '800' },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  productCard: { width: '48.4%', aspectRatio: 0.69, borderRadius: 18, overflow: 'hidden', backgroundColor: colors.bgSoft, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, marginBottom: 2 },
  cardImage: { flex: 1, justifyContent: 'flex-start' },
  saveButton: { position: 'absolute', top: 9, right: 9, width: 31, height: 31, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(7,3,4,0.60)', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(255,255,255,0.17)' },
  productInfo: { position: 'absolute', left: 11, right: 11, bottom: 10 },
  brand: { color: mode === 'dark' ? 'rgba(255,255,255,0.62)' : colors.textMuted, fontSize: 8, fontWeight: '900', letterSpacing: 1.15, marginBottom: 4 },
  productName: { color: mode === 'dark' ? '#fff' : colors.text, fontSize: 12, lineHeight: 15, fontWeight: '800', minHeight: 30, marginBottom: 7, textShadowColor: mode === 'dark' ? 'rgba(0,0,0,0.35)' : 'transparent', textShadowRadius: 8 },
  productFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  priceLine: { flex: 1, flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 5, rowGap: 1 },
  price: { color: mode === 'dark' ? '#fff' : colors.text, fontSize: 11.5, fontWeight: '900' },
  oldPrice: { color: mode === 'dark' ? 'rgba(255,255,255,0.48)' : colors.textFaint, fontSize: 8.5, textDecorationLine: 'line-through' },
  quickAdd: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  emptyState: { alignItems: 'center', paddingTop: 42, paddingHorizontal: 28 },
  emptyIcon: { width: 54, height: 54, alignItems: 'center', justifyContent: 'center', borderRadius: 18, backgroundColor: 'rgba(168,50,64,0.14)', marginBottom: 13 },
  emptyTitle: { color: colors.text, fontSize: 16, fontWeight: '800', textAlign: 'center' },
  emptyBody: { color: colors.textMuted, fontSize: 12.5, lineHeight: 19, textAlign: 'center', marginTop: 6, maxWidth: 250 },
  clearButton: { marginTop: 16, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, backgroundColor: 'rgba(168,50,64,0.25)', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(222,77,88,0.5)' },
  clearButtonText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  modalScreen: { flex: 1, backgroundColor: colors.bg },
  modalHeader: { minHeight: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  modalIconButton: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 13, backgroundColor: colors.placeholder, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line },
  modalHeaderTitle: { color: colors.textFaint, fontSize: 9, fontWeight: '900', letterSpacing: 2.3 },
  detailContent: { paddingHorizontal: 16, paddingTop: 14 },
  detailImageWrap: { height: 300, borderRadius: 22, overflow: 'hidden', backgroundColor: colors.placeholder, marginBottom: 20 },
  detailBrand: { color: colors.navActive, fontSize: 9, fontWeight: '900', letterSpacing: 2, marginBottom: 6 },
  detailName: { color: colors.text, fontSize: 26, lineHeight: 31, fontWeight: '900', letterSpacing: -0.7 },
  detailPriceLine: { flexDirection: 'row', alignItems: 'baseline', gap: 9, marginTop: 8 },
  detailPrice: { color: colors.text, fontSize: 19, fontWeight: '900' },
  detailOldPrice: { color: colors.textFaint, fontSize: 13, textDecorationLine: 'line-through' },
  detailDescription: { color: colors.textMuted, fontSize: 13.5, lineHeight: 21, marginTop: 15 },
  sellerCard: { flexDirection: 'row', alignItems: 'center', gap: 11, marginTop: 22, padding: 13, borderRadius: 17, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, backgroundColor: colors.bgSoft },
  sellerAvatar: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 15, backgroundColor: colors.accentDim, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.accent },
  sellerAvatarText: { color: colors.text, fontSize: 17, fontWeight: '900' },
  sellerInfo: { flex: 1 },
  sellerLabel: { color: colors.textFaint, fontSize: 8, fontWeight: '900', letterSpacing: 1.35 },
  sellerName: { color: colors.text, fontSize: 13, fontWeight: '800', marginTop: 3 },
  ratingPill: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 999, backgroundColor: 'rgba(255,193,92,0.10)' },
  ratingText: { color: colors.text, fontSize: 11, fontWeight: '800' },
  shippingRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16 },
  shippingText: { color: colors.textMuted, fontSize: 12 },
  detailDock: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingHorizontal: 18, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line, backgroundColor: colors.bgSoft },
  dockLabel: { color: colors.textFaint, fontSize: 8, fontWeight: '900', letterSpacing: 1.2 },
  dockPrice: { color: colors.text, fontSize: 15, fontWeight: '900', marginTop: 3 },
  addButton: { minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 20, borderRadius: 14, backgroundColor: colors.accent },
  addButtonText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  bagOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.52)' },
  bagBackdrop: StyleSheet.absoluteFill,
  bagSheet: { maxHeight: '82%', minHeight: 310, paddingHorizontal: 18, paddingTop: 10, borderTopLeftRadius: 26, borderTopRightRadius: 26, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, backgroundColor: colors.bgSoft },
  sheetHandle: { width: 38, height: 4, alignSelf: 'center', borderRadius: 2, backgroundColor: colors.lineStrong, marginBottom: 16 },
  bagSheetHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  bagSheetTitle: { color: colors.text, fontSize: 22, fontWeight: '900', letterSpacing: -0.5 },
  bagSheetSubtitle: { color: colors.textFaint, fontSize: 11, marginTop: 3 },
  bagEmpty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, paddingBottom: 18 },
  bagList: { flexGrow: 0, marginBottom: 12 },
  bagItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  bagItemImage: { width: 62, height: 70, borderRadius: 13, backgroundColor: colors.placeholder },
  bagItemInfo: { flex: 1 },
  bagItemName: { color: colors.text, fontSize: 12, lineHeight: 16, fontWeight: '800', marginBottom: 5 },
  bagItemPrice: { color: colors.textMuted, fontSize: 10.5, fontWeight: '700' },
  bagTotalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 13, paddingBottom: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  bagTotalLabel: { color: colors.textMuted, fontSize: 13, fontWeight: '700' },
  bagTotalPrice: { color: colors.text, fontSize: 14, fontWeight: '900' },
  checkoutButton: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 14, backgroundColor: colors.accent },
  checkoutText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  checkoutNote: { color: colors.textFaint, fontSize: 10, textAlign: 'center', marginTop: 9 },
  });
}
