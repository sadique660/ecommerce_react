import React from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, RootState, toggleWishlist } from '../src/store';
import { getProducts } from '../src/services/api';
import ProductRating from '../src/components/ProductRating';

export default function SearchResults() {
  const { q = '' } = useLocalSearchParams<{ q: string }>();
  const term = Array.isArray(q) ? q[0] : q;
  const { data = [], isLoading, isError } = useQuery({ queryKey: ['products'], queryFn: getProducts });
  const normalized = term.toLowerCase().trim();
  const results = data.filter((item) => [item.name, item.brand, item.categoryName].some((value) => String(value || '').toLowerCase().includes(normalized)));
  const dispatch = useDispatch();
  return <View className="flex-1 bg-canvas"><View className="bg-white px-5 pb-4 pt-10"><TouchableOpacity onPress={() => router.back()} className="mb-3 h-9 w-9 items-center justify-center rounded-full bg-[#eff8f2]"><Ionicons name="arrow-back" size={19} color="#26352c" /></TouchableOpacity><Text className="text-[10px] font-bold tracking-[1.3px] text-brand">SEARCH RESULTS</Text><Text className="mt-1 text-xl font-black text-ink">Results for “{term}”</Text><Text className="mt-1 text-xs text-muted">{results.length} products found</Text></View>
    {isLoading ? <ActivityIndicator className="mt-12" color="#168451" /> : isError ? <Text className="p-6 text-center text-muted">Could not load search results. Check your connection.</Text> : <ScrollView contentContainerStyle={{ padding: 16 }}><View className="flex-row flex-wrap justify-between">{results.map((item) => <SearchProductCard key={item._id} item={item} onAdd={() => dispatch(addToCart({ id: item._id, name: item.name, price: Number(item.discountPrice || item.price || 0), image: item.images?.[0] }))} />)}</View>{results.length === 0 && <Text className="py-12 text-center text-muted">No products match this search.</Text>}</ScrollView>}
  </View>;
}

function SearchProductCard({ item, onAdd }: { item: import('../src/services/api').Product; onAdd: () => void }) {
  const saved = useSelector((state: RootState) => state.shop.wishlist.some((product) => product.id === item._id));
  const dispatch = useDispatch();
  const price = Number(item.discountPrice || item.price || 0);
  const savedItem = { id: item._id, name: item.name, price, image: item.images?.[0] };
  return <View className="mb-3 w-[48.5%] overflow-hidden rounded-3xl border border-[#edf0ed] bg-white"><View><TouchableOpacity onPress={() => router.push({ pathname: '/product/[id]', params: { id: item._id } })}>{item.images?.[0] ? <Image source={{ uri: item.images[0] }} className="h-44 w-full bg-[#f1f5f1]" resizeMode="cover" /> : <View className="h-44 items-center justify-center bg-[#f1f5f1]"><Ionicons name="bag-outline" size={36} color="#8ba395" /></View>}</TouchableOpacity><TouchableOpacity accessibilityLabel={saved ? 'Remove from wishlist' : 'Add to wishlist'} onPress={() => dispatch(toggleWishlist(savedItem))} className="absolute right-2 top-2 h-9 w-9 items-center justify-center rounded-full bg-white/95"><Ionicons name={saved ? 'heart' : 'heart-outline'} size={19} color={saved ? '#e34d67' : '#53645a'} /></TouchableOpacity></View><View className="p-3"><Text onPress={() => router.push({ pathname: '/product/[id]', params: { id: item._id } })} numberOfLines={1} className="text-sm font-semibold text-ink">{item.name}</Text><View className="mt-1"><ProductRating rating={item.rating} /></View><View className="mt-2 flex-row items-center justify-between"><Text className="font-extrabold text-ink">₹{price}</Text><TouchableOpacity accessibilityLabel="Add to bag" onPress={onAdd} className="h-9 w-9 items-center justify-center rounded-full bg-[#e9f7ef]"><Ionicons name="add" size={22} color="#168451" /></TouchableOpacity></View></View></View>;
}
