import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { router } from 'expo-router';
import { clearSession, RootState } from '../../src/store';

export default function Account() {
  const user = useSelector((state: RootState) => state.shop.user); const dispatch = useDispatch();
  return <View className="flex-1 bg-canvas"><View className="bg-white px-5 pb-4 pt-10"><Text className="text-[10px] font-bold tracking-[1.3px] text-brand">YOUR SHOPSTICK</Text><Text className="mt-1 text-xl font-black text-ink">My account</Text></View>
    <View className="m-5 flex-row items-center rounded-3xl bg-white p-5"><View className="mr-4 h-14 w-14 items-center justify-center rounded-full bg-[#e8f6ed]"><Ionicons name="person" size={25} color="#168451" /></View><View><Text className="text-lg font-extrabold text-ink">{user?.name || 'Shopstick shopper'}</Text><Text className="mt-1 text-sm text-muted">{user?.email || ''}</Text></View></View>
    <TouchableOpacity onPress={() => { dispatch(clearSession()); router.replace('/auth'); }} className="mx-5 mt-1 flex-row items-center rounded-2xl bg-white p-4"><Ionicons name="log-out-outline" size={21} color="#d34848" /><Text className="ml-3 font-semibold text-[#bf3d3d]">Sign out</Text><Ionicons name="chevron-forward" size={18} color="#a6afa9" style={{ marginLeft: 'auto' }} /></TouchableOpacity>
  </View>;
}
