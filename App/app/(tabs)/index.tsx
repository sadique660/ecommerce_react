import React from 'react';
import { ActivityIndicator, Image, ImageBackground, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, RootState, toggleWishlist } from '../../src/store';
import { Category, getCategories, getFeatured, getProducts, Product } from '../../src/services/api';
import ProductRating from '../../src/components/ProductRating';

const categoryIcons = ['👗', '💄', '🏠', '⌚', '🎧', '🧸', '🥑', '👟'];
const imageOf = (p: Product) => p.images?.[0];
const displayName = (c: Category) => c.name || c.catName || 'Collection';

function ProductCard({ item, grid = false }: { item: Product; grid?: boolean }) {
  const dispatch = useDispatch();
  const price = Number(item.discountPrice || item.price || 0);
  const saved = useSelector((state: RootState) => state.shop.wishlist.some((product) => product.id === item._id));
  const product = { id: item._id, name: item.name, price, image: imageOf(item) };
  return <View className={`${grid ? 'mb-3 w-[48.5%]' : 'mr-3 w-[166px]'} overflow-hidden rounded-3xl border border-[#edf0ed] bg-white`}>
    <TouchableOpacity activeOpacity={0.9} onPress={() => router.push({ pathname: '/product/[id]', params: { id: item._id } })} className={`${grid ? 'h-44' : 'h-40'} bg-[#f1f5f1]`}>
      {imageOf(item) ? <Image source={{ uri: imageOf(item) }} className="h-full w-full" resizeMode="cover" /> : <View className="flex-1 items-center justify-center"><Ionicons name="bag-outline" size={36} color="#8ba395" /></View>}
      <View className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-1"><Text className="text-[10px] font-bold text-brand">{item.brand || 'POPULAR'}</Text></View>
      <TouchableOpacity accessibilityLabel={saved ? 'Remove from wishlist' : 'Add to wishlist'} onPress={() => dispatch(toggleWishlist(product))} className="absolute right-2 top-2 h-9 w-9 items-center justify-center rounded-full bg-white/95"><Ionicons name={saved ? 'heart' : 'heart-outline'} size={19} color={saved ? '#e34d67' : '#53645a'} /></TouchableOpacity>
    </TouchableOpacity>
    <View className="p-3"><Text onPress={() => router.push({ pathname: '/product/[id]', params: { id: item._id } })} numberOfLines={1} className="text-sm font-semibold text-ink">{item.name}</Text><View className="mt-1"><ProductRating rating={item.rating} /></View><View className="mt-2 flex-row items-center justify-between"><Text className="font-extrabold text-ink">₹{price}</Text><TouchableOpacity accessibilityLabel="Add to bag" onPress={() => dispatch(addToCart(product))} className="h-9 w-9 items-center justify-center rounded-full bg-[#e9f7ef]"><Ionicons name="add" size={22} color="#168451" /></TouchableOpacity></View></View>
  </View>;
}

export default function Home() {
  const products = useQuery({ queryKey: ['products'], queryFn: getProducts });
  const featured = useQuery({ queryKey: ['featured'], queryFn: getFeatured });
  const categories = useQuery({ queryKey: ['categories'], queryFn: getCategories });
  const items = featured.data?.length ? featured.data : products.data || [];
  const [search, setSearch] = React.useState('');
  const [categoryFilter, setCategoryFilter] = React.useState('');
  const allProducts = products.data || [];
  const normalize = (value: unknown) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const query = normalize(search.trim());
  const matchesSearch = (item: Product) => !query || [item.name, item.brand, item.categoryName, (item as any).title, (item as any).productTitle].some((value) => normalize(value).includes(query));
  const filteredFeatured = items.filter(matchesSearch);
  const suggestions = query ? allProducts.filter(matchesSearch).slice(0, 6) : [];
  const openSearch = (term: string) => { setSearch(''); router.push({ pathname: '/search', params: { q: term } }); };
  return <View className="flex-1 bg-canvas">
    <ScrollView stickyHeaderIndices={[0]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
      <View className="bg-white px-5 pb-3 pt-10">
        <View className="mb-3 flex-row items-center justify-between"><View><Text className="text-[10px] font-medium text-muted">GOOD DAY, SHOPPER</Text><Text className="mt-0.5 text-lg font-black text-ink" style={{ fontFamily: 'sans-serif-rounded', fontSize: 18, fontWeight: '700' }}>Find your style<Text className="text-brand">.</Text></Text></View><View className="flex-row"><TouchableOpacity onPress={() => router.push('/wishlist')} className="mr-2 h-10 w-10 items-center justify-center rounded-full bg-[#eff8f2]"><Ionicons name="heart-outline" size={20} color="#26352c" /></TouchableOpacity><TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full bg-[#eff8f2]"><Ionicons name="notifications-outline" size={20} color="#26352c" /></TouchableOpacity></View></View>
        <View className="h-12 flex-row items-center rounded-2xl bg-[#f4f6f4] px-4"><Ionicons name="search-outline" size={19} color="#78847d" /><TextInput value={search} onChangeText={setSearch} onSubmitEditing={() => search.trim() && openSearch(search.trim())} placeholder="Search products, brands..." placeholderTextColor="#89948d" returnKeyType="search" className="ml-3 flex-1 text-sm text-ink" />{search.length > 0 && <TouchableOpacity onPress={() => setSearch('')}><Ionicons name="close-circle" size={19} color="#78847d" /></TouchableOpacity>}</View>
        {!!query && <View className="mt-2 overflow-hidden rounded-2xl border border-[#edf0ed] bg-white">{suggestions.map((item) => <TouchableOpacity key={item._id} onPress={() => openSearch(item.name)} className="flex-row items-center border-b border-[#f0f2f0] px-4 py-3"><Ionicons name="search-outline" size={17} color="#78847d" /><Text numberOfLines={1} className="ml-3 flex-1 text-sm text-ink">{item.name}</Text><Ionicons name="arrow-forward" size={16} color="#9aa59e" /></TouchableOpacity>)}{suggestions.length === 0 && <Text className="px-4 py-3 text-sm text-muted">No matching suggestions</Text>}<TouchableOpacity onPress={() => openSearch(search.trim())} className="px-4 py-3"><Text className="text-sm font-bold text-brand">See all results for “{search.trim()}”</Text></TouchableOpacity></View>}
      </View>
      <View className="px-5 pt-4"><ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000&q=85' }} imageStyle={{ borderRadius: 26 }} className="h-48 overflow-hidden rounded-[26px] bg-brand"><View className="flex-1 justify-center bg-[#123e2b]/65 px-6"><Text className="text-[10px] font-bold tracking-[1.7px] text-gold">THE NEW SEASON</Text><Text className="mt-2 max-w-[210px] text-xl font-black leading-7 text-white">A little joy in every find.</Text><Text className="mt-2 text-xs font-medium text-white/85">Discover your next favourite</Text><View className="mt-3 self-start rounded-full bg-gold px-4 py-2"><Text className="text-[10px] font-extrabold text-ink">SHOP THE EDIT →</Text></View></View></ImageBackground></View>
      <View className="mt-5"><View className="mb-3 flex-row items-end justify-between px-5"><View><Text className="text-lg font-extrabold text-ink">Shop by category</Text><Text className="mt-0.5 text-[11px] text-muted">A world of good finds</Text></View><Text onPress={() => router.push('/categories')} className="text-[11px] font-bold text-brand">See all</Text></View>
        {categories.isLoading ? <ActivityIndicator color="#3bb77e" /> : <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>{(categories.data || []).slice(0, 8).map((cat, i) => <TouchableOpacity onPress={() => setCategoryFilter(categoryFilter === displayName(cat) ? '' : displayName(cat))} key={cat._id} className="mr-3 w-[76px] items-center"><View className={`h-[68px] w-[68px] items-center justify-center rounded-[24px] ${categoryFilter === displayName(cat) ? 'bg-[#d8f1e1]' : 'bg-white'}`}><Text className="text-3xl">{categoryIcons[i % categoryIcons.length]}</Text></View><Text numberOfLines={1} className="mt-2 text-xs font-semibold text-ink">{displayName(cat)}</Text></TouchableOpacity>)}</ScrollView>}
      </View>
      <View className="mt-6"><View className="mb-3 flex-row items-end justify-between px-5"><View><Text className="text-lg font-extrabold text-ink">Picked for you</Text><Text className="mt-0.5 text-[11px] text-muted">Fresh finds worth a look</Text></View><Text className="text-[11px] font-bold text-brand">View all</Text></View>
        {products.isLoading || featured.isLoading ? <ActivityIndicator className="mt-5" color="#3bb77e" /> : products.isError && featured.isError ? <View className="mx-5 rounded-2xl bg-white p-5"><Text className="font-semibold text-ink">Couldn’t load the shop just yet</Text><Text className="mt-1 text-xs text-muted">Check EXPO_PUBLIC_API_URL and make sure the backend is running.</Text></View> : <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>{items.slice(0, 10).map(item => <ProductCard key={item._id} item={item} />)}</ScrollView>}
      </View>
      <View className="mx-5 mt-6 flex-row items-center rounded-3xl bg-[#e5f5e9] p-4"><View className="mr-3 h-12 w-12 items-center justify-center rounded-2xl bg-white"><Text className="text-2xl">🎁</Text></View><View className="flex-1"><Text className="font-extrabold text-ink">Good things come with rewards</Text><Text className="mt-1 text-xs text-[#54725f]">Explore new arrivals picked for you.</Text></View><Ionicons name="arrow-forward" size={18} color="#168451" /></View>
      <View className="mt-7 px-5"><View className="mb-1 flex-row items-center justify-between"><Text className="text-xl font-extrabold text-ink">{categoryFilter || 'All products'}</Text>{categoryFilter ? <Text onPress={() => setCategoryFilter('')} className="text-xs font-bold text-brand">Clear</Text> : null}</View><Text className="mb-4 text-xs text-muted">Browse everything in the shop</Text>{products.isLoading ? <ActivityIndicator color="#3bb77e" /> : <View className="flex-row flex-wrap justify-between">{allProducts.filter((item) => !categoryFilter || normalize(item.categoryName) === normalize(categoryFilter)).map(item => <ProductCard key={item._id} item={item} grid />)}</View>}</View>
    </ScrollView>
  </View>;
}
