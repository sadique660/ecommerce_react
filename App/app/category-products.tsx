import React from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { getProductsByCategory, getProductsByCategoryId, Product } from '../src/services/api';
import { addToCart, RootState, toggleWishlist } from '../src/store';
import ProductRating from '../src/components/ProductRating';

function CategoryProductCard({ item }: { item: Product }) {
  const dispatch = useDispatch();
  const saved = useSelector((state: RootState) => state.shop.wishlist.some((entry) => entry.id === item._id));
  const price = Number(item.discountPrice || item.price || 0);
  const cartItem = { id: item._id, name: item.name, price, image: item.images?.[0] };
  return <View className="mb-3 w-[48.5%] overflow-hidden rounded-3xl border border-[#edf0ed] bg-white">
    <View>
      <TouchableOpacity accessibilityLabel={`View ${item.name}`} onPress={() => router.push({ pathname: '/product/[id]', params: { id: item._id } })} className="h-44 bg-[#f1f5f1]">
        {item.images?.[0] ? <Image source={{ uri: item.images[0] }} className="h-full w-full" resizeMode="cover" /> : <View className="flex-1 items-center justify-center"><Ionicons name="bag-outline" size={34} color="#8ba395" /></View>}
      </TouchableOpacity>
      <TouchableOpacity accessibilityLabel={saved ? 'Remove from wishlist' : 'Add to wishlist'} onPress={() => dispatch(toggleWishlist(cartItem))} className="absolute right-2 top-2 h-9 w-9 items-center justify-center rounded-full bg-white/95"><Ionicons name={saved ? 'heart' : 'heart-outline'} size={19} color={saved ? '#e34d67' : '#53645a'} /></TouchableOpacity>
    </View>
    <View className="p-3"><Text numberOfLines={1} onPress={() => router.push({ pathname: '/product/[id]', params: { id: item._id } })} className="text-sm font-semibold text-ink">{item.name}</Text><View className="mt-1"><ProductRating rating={item.rating} /></View><View className="mt-2 flex-row items-center justify-between"><Text className="font-extrabold text-ink">₹{price}</Text><TouchableOpacity accessibilityLabel="Add to bag" onPress={() => dispatch(addToCart(cartItem))} className="h-9 w-9 items-center justify-center rounded-full bg-[#e9f7ef]"><Ionicons name="add" size={21} color="#168451" /></TouchableOpacity></View></View>
  </View>;
}

export default function CategoryProducts() {
  const { categoryId = '', categoryName = 'Collection' } = useLocalSearchParams<{ categoryId: string; categoryName: string }>();
  const { data: products = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['category-products', categoryId || categoryName],
    queryFn: () => categoryId ? getProductsByCategoryId(categoryId) : getProductsByCategory(categoryName),
  });
  return <View className="flex-1 bg-canvas">
    <View className="bg-white px-5 pb-4 pt-10"><TouchableOpacity onPress={() => router.back()} className="mb-3 h-9 w-9 items-center justify-center rounded-full bg-[#eff8f2]"><Ionicons name="arrow-back" size={19} color="#26352c" /></TouchableOpacity><Text className="text-[10px] font-bold tracking-[1.3px] text-brand">SHOP BY CATEGORY</Text><Text className="mt-1 text-xl font-black text-ink">{categoryName}</Text><Text className="mt-1 text-xs text-muted">{products.length} {products.length === 1 ? 'product' : 'products'} in this collection</Text></View>
    {isLoading ? <ActivityIndicator className="mt-12" color="#168451" /> : isError ? <View className="flex-1 items-center justify-center px-8"><Text className="text-center text-sm text-muted">Could not load products in this category.</Text><TouchableOpacity onPress={() => refetch()} className="mt-4 rounded-xl bg-brand px-5 py-3"><Text className="font-bold text-white">Try again</Text></TouchableOpacity></View> : products.length ? <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}><View className="flex-row flex-wrap justify-between">{products.map((item) => <CategoryProductCard key={item._id} item={item} />)}</View></ScrollView> : <View className="flex-1 items-center justify-center px-8"><View className="mb-4 h-20 w-20 items-center justify-center rounded-3xl bg-[#e7f5eb]"><Ionicons name="search-outline" size={36} color="#168451" /></View><Text className="text-lg font-bold text-ink">No products found</Text><Text className="mt-2 text-center text-sm text-muted">There aren’t any products in this category yet.</Text></View>}
  </View>;
}
