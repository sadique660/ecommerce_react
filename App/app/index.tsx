import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useSelector } from 'react-redux';
import { RootState } from '../src/store';

export default function Splash() {
  const token = useSelector((state: RootState) => state.shop.token);
  useEffect(() => { const timer = setTimeout(() => router.replace(token ? '/(tabs)' : '/auth'), 1300); return () => clearTimeout(timer); }, [token]);
  return <View className="flex-1 items-center justify-center bg-brand">
    <View className="h-20 w-20 items-center justify-center rounded-[28px] bg-white/15"><Text className="text-6xl font-black text-gold">s</Text></View>
    <Text className="mt-4 text-3xl font-black tracking-tight text-white">shopstick</Text>
    <Text className="mt-1 text-sm font-medium text-white/75">EVERYDAY, MADE EASIER</Text>
    <ActivityIndicator className="absolute bottom-16" color="white" />
  </View>;
}
