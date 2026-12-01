import React from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getOrder } from '../src/services/api';

const steps = [
  { id: 'pending', label: 'Order placed', description: 'We received your order.' },
  { id: 'confirmed', label: 'Confirmed', description: 'The vendor confirmed this item.' },
  { id: 'processing', label: 'Preparing', description: 'Your item is being prepared.' },
  { id: 'shipped', label: 'Shipped', description: 'Your item is on its way.' },
  { id: 'out_for_delivery', label: 'Out for delivery', description: 'Your item is close to your address.' },
  { id: 'delivered', label: 'Delivered', description: 'Your item has been delivered.' },
];

export default function OrderTracking() {
  const { orderId, productId } = useLocalSearchParams<{ orderId: string; productId: string }>();
  const { data: order, isLoading, isError, refetch, dataUpdatedAt } = useQuery({
    queryKey: ['order-tracking', orderId],
    queryFn: () => getOrder(orderId),
    enabled: Boolean(orderId),
    refetchInterval: 10000,
  });
  const product = order?.products?.find((item) => item._id === productId);
  const currentStatus = String(product?.status || order?.status || 'pending').toLowerCase();
  const currentStep = steps.findIndex((step) => step.id === currentStatus);
  const history = product?.statusHistory?.length
    ? product.statusHistory
    : order ? [{ status: currentStatus, updatedAt: order.date }] : [];
  const formatStatus = (status: string) => status.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

  return <View className="flex-1 bg-canvas">
    <View className="bg-white px-5 pb-4 pt-10"><TouchableOpacity onPress={() => router.back()} className="mb-3 h-9 w-9 items-center justify-center rounded-full bg-[#eff8f2]"><Ionicons name="arrow-back" size={19} color="#26352c" /></TouchableOpacity><Text className="text-[10px] font-bold tracking-[1.3px] text-brand">ORDER TRACKING</Text><Text className="mt-1 text-xl font-black text-ink" style={{ fontFamily: 'sans-serif-rounded', fontSize: 20, fontWeight: '700' }}>Track your item</Text><Text className="mt-1 text-xs text-muted">Order #{order?.paymentId || orderId?.slice(-8).toUpperCase()}</Text></View>
    {isLoading ? <ActivityIndicator className="mt-12" color="#168451" /> : isError || !order || !product ? <View className="flex-1 items-center justify-center px-8"><Text className="text-center text-sm text-muted">Couldn’t load tracking details.</Text><TouchableOpacity onPress={() => refetch()} className="mt-4 rounded-xl bg-brand px-5 py-3"><Text className="font-bold text-white">Try again</Text></TouchableOpacity></View> : <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      <View className="rounded-3xl bg-white p-4"><View className="flex-row items-center">{product.image ? <Image source={{ uri: product.image }} className="h-20 w-20 rounded-2xl bg-[#f1f5f1]" /> : <View className="h-20 w-20 items-center justify-center rounded-2xl bg-[#f1f5f1]"><Ionicons name="bag-outline" size={30} color="#8ba395" /></View>}<View className="ml-3 flex-1"><Text className="font-extrabold text-ink">{product.productTitle}</Text><Text className="mt-1 text-sm text-muted">Qty: {product.quantity} · ₹{product.total}</Text><Text className="mt-2 font-bold capitalize text-brand">{formatStatus(currentStatus)}</Text></View></View></View>
      <View className="mt-4 rounded-3xl bg-white p-5"><View className="flex-row items-center justify-between"><Text className="text-lg font-extrabold text-ink">Tracking updates</Text><TouchableOpacity accessibilityLabel="Refresh tracking" onPress={() => refetch()}><Ionicons name="refresh" size={20} color="#168451" /></TouchableOpacity></View>
        {currentStatus === 'cancelled' ? <View className="mt-5 rounded-2xl bg-[#fff0f1] p-4"><Text className="font-bold text-[#c63d4d]">This item was cancelled.</Text></View> : steps.map((step, index) => {
          const completed = currentStep >= 0 && index <= currentStep;
          const event = history.find((entry) => entry.status === step.id);
          return <View key={step.id} className="flex-row">
            <View className="mr-3 items-center"><View className={`h-7 w-7 items-center justify-center rounded-full ${completed ? 'bg-brand' : 'bg-white border-2 border-[#d9e2dc]'}`}><Ionicons name={completed ? 'checkmark' : 'ellipse-outline'} size={completed ? 16 : 13} color={completed ? 'white' : '#89948d'} /></View>{index < steps.length - 1 && <View className={`my-1 min-h-8 w-0.5 flex-1 ${completed && index < currentStep ? 'bg-brand' : 'bg-[#edf0ed]'}`} />}</View>
            <View className="flex-1 pb-5"><Text className={`font-bold ${completed ? 'text-ink' : 'text-muted'}`}>{step.label}</Text><Text className="mt-1 text-sm text-muted">{step.description}</Text>{event ? <Text className="mt-1 text-xs text-muted">{new Date(event.updatedAt).toLocaleString()}</Text> : null}</View>
          </View>;
        })}
        <Text className="mt-1 text-xs text-muted">Updates automatically every few seconds · Last refreshed {new Date(dataUpdatedAt).toLocaleTimeString()}</Text>
      </View>
      <View className="mt-4 rounded-3xl bg-white p-4"><Text className="font-bold text-ink">Delivering to</Text><Text className="mt-2 text-sm leading-5 text-muted">{order.address}, {order.pincode}</Text></View>
    </ScrollView>}
  </View>;
}
