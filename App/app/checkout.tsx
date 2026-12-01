import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { api, getSavedAddress, saveAddress } from '../src/services/api';
import { clearCart, removeFromCart, RootState } from '../src/store';

export default function Checkout() {
  const cart = useSelector((state: RootState) => state.shop.cart);
  const user = useSelector((state: RootState) => state.shop.user);
  const token = useSelector((state: RootState) => state.shop.token);
  const dispatch = useDispatch();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const userId = user?._id || user?.id;

  useEffect(() => {
    if (!userId || !token) return;
    getSavedAddress(userId, token).then((saved) => {
      if (!saved) return;
      setName(saved.fullName || user?.name || '');
      setEmail(saved.email || user?.email || '');
      setPhone(saved.phoneNumber || user?.phone || '');
      setAddress([saved.addressLine1, saved.addressLine2, saved.city, saved.state].filter(Boolean).join(', '));
      setPincode(String(saved.pincode || ''));
    }).catch(() => setError('Saved address could not be loaded. You can still enter it below.'));
  }, [userId, token]);

  const itemCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const total = cart.reduce((sum, line) => sum + line.price * line.quantity, 0);

  const placeOrder = async () => {
    setError('');
    if (!cart.length) { setError('Your bag is empty.'); return; }
    if (!name.trim() || !phone.trim() || !address.trim() || !pincode.trim()) { setError('Please complete your name, phone, address and pincode.'); return; }
    if (!userId) { setError('Please sign in again before placing your order.'); return; }
    setBusy(true);
    try {
      await saveAddress(userId, {
        fullName: name.trim(), country: 'India', addressLine1: address.trim(), addressLine2: '', city: '', state: '',
        pincode: pincode.trim(), phoneNumber: phone.trim(), email: email.trim(),
      }, token);
      const { data: orderResult } = await api.post('/api/order/add', {
        name: name.trim(), email: email.trim(), phoneNumber: phone.trim(), address: address.trim(),
        pincode: pincode.trim(), amount: total, userId, paymentId: `COD-${Date.now()}`,
        products: cart.map((line) => ({ productId: line.id, productTitle: line.name, quantity: line.quantity, price: line.price, total: line.price * line.quantity, image: line.image || '' })),
      });
      const createdOrders = orderResult.orders || [orderResult];
      dispatch(clearCart());
      router.replace({ pathname: '/order-success', params: { orderId: createdOrders[0]?._id, orderIds: createdOrders.map((order: any) => order.paymentId).join(',') } });
    } catch (e: any) {
      setError(e?.response?.data?.error || e?.response?.data?.msg || 'Could not place your order. Please try again.');
    } finally { setBusy(false); }
  };

  const fieldClass = 'mb-3 rounded-2xl border border-[#e3eae4] bg-white px-4 py-4 text-base text-ink';
  return <View className="flex-1 bg-canvas">
    <View className="bg-white px-5 pb-4 pt-10">
      <TouchableOpacity onPress={() => router.back()} className="mb-3 h-9 w-9 items-center justify-center rounded-full bg-[#eff8f2]"><Ionicons name="arrow-back" size={19} color="#26352c" /></TouchableOpacity>
      <Text className="text-[10px] font-bold tracking-[1.3px] text-brand">DELIVERY DETAILS</Text>
      <Text className="mt-1 text-2xl font-black text-ink">Checkout</Text>
      <Text className="mt-1 text-xs text-muted">Cash on delivery</Text>
    </View>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, paddingBottom: 28 }}>
      <TextInput value={name} onChangeText={setName} placeholder="Full name" className={fieldClass} />
      <TextInput value={email} onChangeText={setEmail} placeholder="Email address (optional)" keyboardType="email-address" autoCapitalize="none" className={fieldClass} />
      <TextInput value={phone} onChangeText={setPhone} placeholder="Phone number" keyboardType="phone-pad" className={fieldClass} />
      <TextInput value={address} onChangeText={setAddress} placeholder="Full delivery address" multiline className={`${fieldClass} min-h-24`} />
      <TextInput value={pincode} onChangeText={setPincode} placeholder="Pincode" keyboardType="number-pad" className={fieldClass} />

      <View className="mt-2 rounded-2xl bg-white p-4">
        <Text className="font-bold text-ink">Order summary</Text>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={`${itemCount} ${itemCount === 1 ? 'item' : 'items'}. ${summaryExpanded ? 'Hide' : 'View'} order items`}
          onPress={() => setSummaryExpanded((expanded) => !expanded)}
          className="mt-2 flex-row items-center justify-between py-1"
        >
          <Text className="text-sm text-muted">{itemCount} {itemCount === 1 ? 'item' : 'items'}</Text>
          <View className="flex-row items-center">
            <Text className="mr-1 text-xs font-semibold text-brand">{summaryExpanded ? 'Hide items' : 'View items'}</Text>
            <Ionicons name={summaryExpanded ? 'chevron-up' : 'chevron-down'} size={16} color="#168451" />
          </View>
        </TouchableOpacity>

        {summaryExpanded && <View className="mt-2 border-t border-[#edf0ed] pt-2">
          {cart.length ? cart.map((line) => <View key={line.id} className="flex-row items-center border-b border-[#f0f2f0] py-3">
            <View className="h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-[#f1f5f1]">
              {line.image ? <Image source={{ uri: line.image }} className="h-full w-full" resizeMode="cover" /> : <Ionicons name="bag-outline" size={20} color="#8ba395" />}
            </View>
            <View className="ml-3 flex-1">
              <Text numberOfLines={1} className="text-sm font-semibold text-ink">{line.name}</Text>
              <Text className="mt-1 text-xs text-muted">Qty {line.quantity} · ₹{line.price} each</Text>
            </View>
            <Text className="mr-2 text-sm font-bold text-ink">₹{line.price * line.quantity}</Text>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={`Remove ${line.name} from this order`}
              disabled={busy}
              onPress={() => dispatch(removeFromCart(line.id))}
              className="h-9 w-9 items-center justify-center rounded-full bg-[#fff0f1]"
            >
              <Ionicons name="trash-outline" size={18} color="#d94b5b" />
            </TouchableOpacity>
          </View>) : <Text className="py-3 text-sm text-muted">Your bag is empty.</Text>}
        </View>}

        <View className="mt-3 flex-row justify-between">
          <Text className="font-semibold text-muted">Total</Text>
          <Text className="font-black text-ink">₹{total}</Text>
        </View>
      </View>

      {!!error && <Text className="mt-3 text-sm font-medium text-red-600">{error}</Text>}
      <TouchableOpacity disabled={busy || !cart.length} onPress={placeOrder} className="mt-5 h-14 items-center justify-center rounded-2xl bg-brand">
        {busy ? <ActivityIndicator color="white" /> : <Text className="font-bold text-white">Place order · Cash on delivery</Text>}
      </TouchableOpacity>
    </ScrollView>
  </View>;
}
