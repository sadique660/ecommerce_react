import React from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '../../src/services/api';

const emojis = ['🧥', '✨', '🏡', '⌚', '🎧', '🧸', '🥑', '👟', '💄', '🎒'];

export default function Categories() {
  const { data, isLoading, isError } = useQuery({ queryKey: ['categories'], queryFn: getCategories });
  return <View className="flex-1 bg-canvas">
    <View className="bg-white px-5 pb-4 pt-10"><Text className="text-[10px] font-bold tracking-[1.3px] text-brand">DISCOVER</Text><Text className="mt-1 text-xl font-black text-ink">Categories</Text><Text className="mt-1 text-xs text-muted">Find something that feels like you.</Text></View>
    {isLoading ? <ActivityIndicator className="mt-12" color="#3bb77e" /> : isError ? <Text className="p-6 text-center text-muted">Could not load categories. Check the API connection.</Text> : <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 30 }}><View className="flex-row flex-wrap justify-between">{(data || []).map((category, i) => {
      const name = category.name || category.catName || 'Collection';
      const image = category.image || category.catImg;
      return <TouchableOpacity accessibilityRole="button" accessibilityLabel={`Browse ${name} products`} onPress={() => router.push({ pathname: '/category-products', params: { categoryId: category._id, categoryName: name } })} key={category._id} className="mb-3 w-[48.5%] rounded-3xl bg-white p-4">
        <View className="mb-4 h-24 items-center justify-center overflow-hidden rounded-2xl bg-[#eff8f2]">{image ? <Image source={{ uri: image }} className="h-full w-full" resizeMode="cover" /> : <Text className="text-5xl">{emojis[i % emojis.length]}</Text>}</View>
        <Text numberOfLines={1} className="text-base font-extrabold text-ink">{name}</Text><Text className="mt-1 text-xs text-muted">Explore collection →</Text>
      </TouchableOpacity>;
    })}</View></ScrollView>}
  </View>;
}
