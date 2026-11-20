import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getOrder } from '../src/services/api';

export default function OrderSuccess() {
  const { orderId, orderIds } = useLocalSearchParams<{ orderId: string; orderIds?: string }>();
  const orderReferences = String(orderIds || '').split(',').filter(Boolean);
  const { data: order, isLoading } = useQuery({ queryKey: ['order', orderId], queryFn: () => getOrder(orderId), enabled: Boolean(orderId) });
  return <View className="flex-1 items-center justify-center bg-canvas px-6">
    <View className="mb-5 h-24 w-24 items-center justify-center rounded-full bg-[#e5f5e9]"><Ionicons name="checkmark-circle" size={62} color="#168451" /></View>
    <Text className="text-2xl font-black text-ink">Order placed successfully!</Text>
    <Text className="mt-2 text-center text-sm leading-5 text-muted">Thanks for shopping with us. Your order is now being prepared.</Text>
    {isLoading ? <ActivityIndicator className="mt-5" color="#168451" /> : order ? <View className="mt-6 w-full rounded-2xl bg-white p-4"><Text className="font-bold text-ink">Order details</Text>{orderReferences.length > 1 ? orderReferences.map((reference) => <Text key={reference} className="mt-2 text-sm text-muted">Order ID: {reference}</Text>) : <Text className="mt-2 text-sm text-muted">Order ID: {order.paymentId || order._id.slice(-8).toUpperCase()}</Text>}<Text className="mt-2 text-sm text-muted">{order.products?.reduce((count, item) => count + item.quantity, 0) || 0} items in this vendor order</Text><View className="mt-3 flex-row justify-between"><Text className="font-semibold text-muted">Vendor order total</Text><Text className="font-black text-ink">₹{order.amount}</Text></View><Text className="mt-2 text-xs capitalize text-brand">Status: {order.status}</Text></View> : null}
    <TouchableOpacity onPress={() => router.replace('/(tabs)/orders')} className="mt-6 h-14 w-full items-center justify-center rounded-2xl bg-brand"><Text className="font-bold text-white">View my orders</Text></TouchableOpacity>
    <TouchableOpacity onPress={() => router.replace('/(tabs)')} className="mt-3 h-12 w-full items-center justify-center"><Text className="font-bold text-brand">Continue shopping</Text></TouchableOpacity>
  </View>;
}
