import React, { useContext, useEffect } from 'react';
import { View, Text, ActivityIndicator, Image } from 'react-native';
import { router } from 'expo-router';
import { useSelector } from 'react-redux';
import { RootState, SessionReadyContext } from '../src/store';

export default function Splash() {
  const token = useSelector((state: RootState) => state.shop.token);
  const sessionLoaded = useContext(SessionReadyContext);
  useEffect(() => {
    if (!sessionLoaded) return;
    const timer = setTimeout(() => router.replace(token ? '/(tabs)' : '/auth'), 500);
    return () => clearTimeout(timer);
  }, [sessionLoaded, token]);
  return <View className="flex-1 items-center justify-center bg-brand">
    <Image source={require('../assets/shopstick-icon.png')} className="h-20 w-20" resizeMode="contain" />
    <Text className="mt-4 text-2xl font-black tracking-tight text-white">shopstick</Text>
    <Text className="mt-1 text-sm font-medium text-white/75">EVERYDAY, MADE EASIER</Text>
    <ActivityIndicator className="absolute bottom-16" color="white" />
  </View>;
}
