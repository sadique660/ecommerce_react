import React from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { getOrders } from '../../src/services/api';
import { RootState } from '../../src/store';

export default function Orders() {
  const user = useSelector((state: RootState) => state.shop.user);
  const token = useSelector((state: RootState) => state.shop.token);
  const userId = user?._id || user?.id;
  const { data: orders = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['orders', userId],
    queryFn: () => getOrders(userId, token),
    enabled: Boolean(userId && token),
    refetchInterval: 15000,
  });

  return <View className="flex-1 bg-canvas">
    <View className="bg-white px-5 pb-4 pt-10"><Text className="text-[10px] font-bold tracking-[1.3px] text-brand">YOUR SHOPPING</Text><Text className="mt-1 text-xl font-black text-ink">My orders</Text><Text className="mt-1 text-xs text-muted">Track your recent purchases</Text></View>
    {isLoading ? <ActivityIndicator className="mt-12" color="#168451" /> : isError ? <View className="flex-1 items-center justify-center px-8"><Text className="text-center text-sm text-muted">Couldn’t load your orders.</Text><TouchableOpacity onPress={() => refetch()} className="mt-4 rounded-xl bg-brand px-5 py-3"><Text className="font-bold text-white">Try again</Text></TouchableOpacity></View> : !orders.length ? <View className="flex-1 items-center justify-center px-8"><View className="mb-5 h-20 w-20 items-center justify-center rounded-3xl bg-[#e7f5eb]"><Ionicons name="receipt-outline" size={38} color="#168451" /></View><Text className="text-xl font-extrabold text-ink">No orders yet</Text><Text className="mt-2 text-center text-sm text-muted">Your placed orders will appear here.</Text><TouchableOpacity onPress={() => router.replace('/(tabs)')} className="mt-5 rounded-xl bg-brand px-5 py-3"><Text className="font-bold text-white">Explore products</Text></TouchableOpacity></View> : <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
      {orders.map((order) => <View key={order._id} className="mb-4 rounded-3xl bg-white p-4">
        <View className="flex-row items-start justify-between"><View className="flex-1 pr-2"><Text numberOfLines={2} className="font-extrabold text-ink">Order #{order.paymentId || order._id.slice(-8).toUpperCase()}</Text><Text className="mt-1 text-xs text-muted">{new Date(order.date).toLocaleDateString()}</Text></View><View className="rounded-full bg-[#e9f7ef] px-3 py-1"><Text className="text-xs font-bold capitalize text-brand">{order.status}</Text></View></View>
        {order.products?.map((item, index) => <TouchableOpacity accessibilityRole="button" accessibilityLabel={`Track ${item.productTitle}`} onPress={() => router.push({ pathname: '/order-tracking', params: { orderId: order._id, productId: item._id } })} key={item._id || `${order._id}-${index}`} className="mt-4 flex-row items-center">
          {item.image ? <Image source={{ uri: item.image }} className="h-14 w-14 rounded-xl bg-[#f1f5f1]" /> : <View className="h-14 w-14 items-center justify-center rounded-xl bg-[#f1f5f1]"><Ionicons name="bag-outline" size={22} color="#8ba395" /></View>}
          <View className="ml-3 flex-1"><Text numberOfLines={2} className="font-semibold text-ink">{item.productTitle}</Text><Text className="mt-1 text-xs text-muted">Qty: {item.quantity} · ₹{item.price}</Text><Text className="mt-1 text-xs font-bold capitalize text-brand">{item.status || order.status || 'pending'} · Track item</Text></View>
          <View className="items-end"><Text className="font-bold text-ink">₹{item.total}</Text><Ionicons name="chevron-forward" size={17} color="#89948d" /></View>
        </TouchableOpacity>)}
        <View className="mt-4 border-t border-[#edf0ed] pt-3"><Text className="text-xs text-muted">Deliver to: {order.address}, {order.pincode}</Text><View className="mt-3 flex-row justify-between"><Text className="font-semibold text-muted">Order total</Text><Text className="font-black text-ink">₹{order.amount}</Text></View></View>
      </View>)}
    </ScrollView>}
  </View>;
}
