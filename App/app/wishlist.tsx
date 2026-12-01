import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromWishlist, RootState } from '../src/store';

export default function Wishlist() {
  const items = useSelector((state: RootState) => state.shop.wishlist);
  const dispatch = useDispatch();
  return <View className="flex-1 bg-canvas"><View className="bg-white px-5 pb-4 pt-10"><TouchableOpacity onPress={() => router.back()} className="mb-3 h-9 w-9 items-center justify-center rounded-full bg-[#eff8f2]"><Ionicons name="arrow-back" size={19} color="#26352c" /></TouchableOpacity><Text className="text-[10px] font-bold tracking-[1.3px] text-brand">SAVED FOR LATER</Text><Text className="mt-1 text-xl font-black text-ink">Wishlist</Text><Text className="mt-1 text-xs text-muted">{items.length} saved {items.length === 1 ? 'item' : 'items'}</Text></View>
    <ScrollView contentContainerStyle={{ padding: 16 }}>{items.map(item => <View key={item.id} className="mb-3 flex-row items-center rounded-3xl bg-white p-3">{item.image ? <Image source={{ uri: item.image }} className="h-20 w-20 rounded-2xl bg-[#f1f5f1]" /> : <View className="h-20 w-20 items-center justify-center rounded-2xl bg-[#f1f5f1]"><Ionicons name="bag-outline" size={28} color="#8ba395" /></View>}<View className="ml-3 flex-1"><Text numberOfLines={2} className="font-bold text-ink">{item.name}</Text><Text className="mt-1 font-extrabold text-brand">₹{item.price}</Text></View><TouchableOpacity onPress={() => dispatch(addToCart(item))} className="mr-2 h-9 w-9 items-center justify-center rounded-full bg-[#e9f7ef]"><Ionicons name="add" size={20} color="#168451" /></TouchableOpacity><TouchableOpacity onPress={() => dispatch(removeFromWishlist(item.id))} className="h-9 w-9 items-center justify-center rounded-full bg-[#fff0f1]"><Ionicons name="heart" size={18} color="#e34d67" /></TouchableOpacity></View>)}{items.length === 0 && <View className="items-center py-20"><Ionicons name="heart-outline" size={46} color="#8ba395" /><Text className="mt-4 text-lg font-bold text-ink">Nothing saved yet</Text><Text className="mt-1 text-sm text-muted">Tap a heart on any product to save it here.</Text></View>}</ScrollView>
  </View>;
}
