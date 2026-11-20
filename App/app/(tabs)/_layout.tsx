import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { RootState } from '../../src/store';

const icons: Record<string, keyof typeof Ionicons.glyphMap> = { index: 'home-outline', categories: 'grid-outline', cart: 'bag-handle-outline', account: 'person-outline', orders: 'receipt-outline' };
const activeIcons: Record<string, keyof typeof Ionicons.glyphMap> = { index: 'home', categories: 'grid', cart: 'bag-handle', account: 'person', orders: 'receipt' };
export default function TabLayout() {
  const cartCount = useSelector((state: RootState) => state.shop.cart.reduce((sum, line) => sum + line.quantity, 0));
  return <Tabs screenOptions={({ route }) => ({ headerShown: false, tabBarActiveTintColor: '#168451', tabBarInactiveTintColor: '#89948d', tabBarStyle: { height: 66, paddingTop: 8, paddingBottom: 8, borderTopColor: '#edf0ed', backgroundColor: '#fff' }, tabBarLabelStyle: { fontSize: 10, fontWeight: '600' }, tabBarIcon: ({ color, size, focused }) => <>{<Ionicons name={focused ? activeIcons[route.name] || icons[route.name] || 'ellipse' : icons[route.name] || 'ellipse-outline'} size={size} color={color} />}{route.name === 'cart' && cartCount > 0 && <Text style={{ position:'absolute', right:-11, top:-5, minWidth:17, height:17, borderRadius:9, backgroundColor:'#25ae70', color:'white', fontSize:10, lineHeight:17, textAlign:'center', overflow:'hidden' }}>{cartCount}</Text>}</> })}>
    <Tabs.Screen name="index" options={{ title: 'Home' }} /><Tabs.Screen name="categories" options={{ title: 'Explore' }} /><Tabs.Screen name="cart" options={{ title: 'Bag' }} /><Tabs.Screen name="account" options={{ title: 'Account' }} /><Tabs.Screen name="orders" options={{ title: 'Orders' }} />
  </Tabs>;
}
