import React, { useState } from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { useDispatch } from 'react-redux';
import { setSession } from '../src/store';
import { signIn, signUp } from '../src/services/api';

export default function Auth() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState(''); const [phone, setPhone] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [loading, setLoading] = useState(false); const dispatch = useDispatch();
  const submit = async () => {
    setError('');
    if (!email.trim() || !password || (mode === 'signup' && (!name.trim() || !phone.trim()))) { setError('Please complete all fields.'); return; }
    setLoading(true);
    try {
      const result = mode === 'login' ? await signIn(email.trim(), password) : await signUp(name.trim(), phone.trim(), email.trim(), password);
      if (!result?.token) throw new Error(result?.msg || 'Could not sign in. Please try again.');
      dispatch(setSession({ token: result.token, user: result.user })); router.replace('/(tabs)');
    } catch (e: any) { setError(e?.response?.data?.msg || e?.message || 'Unable to connect. Check the API address and try again.'); }
    finally { setLoading(false); }
  };
  return <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 bg-canvas">
    <View className="flex-1 justify-center px-7">
      <View className="mb-7 flex-row items-center"><Image source={require('../assets/shopstick-icon.png')} className="mr-3 h-11 w-11" resizeMode="contain" /><Text className="text-xl font-black text-ink">shopstick</Text></View>
      <Text className="text-xl font-black text-ink" style={{ fontFamily: 'sans-serif-rounded', fontSize: 20, fontWeight: '700' }}>{mode === 'login' ? 'Welcome back' : 'Create account'}</Text>
      <Text className="mt-1 mb-5 text-xs text-muted">{mode === 'login' ? 'Sign in to discover something lovely.' : 'A better way to shop starts here.'}</Text>
      {mode === 'signup' && <TextInput value={name} onChangeText={setName} placeholder="Full name" placeholderTextColor="#9aa59e" className="mb-2.5 rounded-2xl border border-[#e3eae4] bg-white px-4 py-3 text-sm text-ink" style={{ fontFamily: 'sans-serif', fontSize: 14 }} />}
      {mode === 'signup' && <TextInput value={phone} onChangeText={setPhone} placeholder="Phone number" keyboardType="phone-pad" placeholderTextColor="#9aa59e" className="mb-2.5 rounded-2xl border border-[#e3eae4] bg-white px-4 py-3 text-sm text-ink" style={{ fontFamily: 'sans-serif', fontSize: 14 }} />}
      <TextInput value={email} onChangeText={setEmail} placeholder="Email address" autoCapitalize="none" keyboardType="email-address" placeholderTextColor="#9aa59e" className="mb-2.5 rounded-2xl border border-[#e3eae4] bg-white px-4 py-3 text-sm text-ink" style={{ fontFamily: 'sans-serif', fontSize: 14 }} />
      <TextInput value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry placeholderTextColor="#9aa59e" className="mb-2.5 rounded-2xl border border-[#e3eae4] bg-white px-4 py-3 text-sm text-ink" style={{ fontFamily: 'sans-serif', fontSize: 14 }} />
      {!!error && <Text className="mb-3 text-sm font-medium text-red-600">{error}</Text>}
      <TouchableOpacity disabled={loading} onPress={submit} className="mt-2 h-14 items-center justify-center rounded-2xl bg-brand">{loading ? <ActivityIndicator color="white" /> : <Text className="text-base font-bold text-white">{mode === 'login' ? 'Sign in' : 'Create account'}</Text>}</TouchableOpacity>
      <View className="mt-6 flex-row justify-center"><Text className="text-sm text-muted">{mode === 'login' ? "New to Shopstick? " : 'Already have an account? '}</Text><Text onPress={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }} className="text-sm font-bold text-brand">{mode === 'login' ? 'Create an account' : 'Sign in'}</Text></View>
    </View>
  </KeyboardAvoidingView>;
}
