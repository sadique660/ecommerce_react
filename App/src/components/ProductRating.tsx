import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProductRating({ rating }: { rating?: number | string }) {
  const value = Number(rating || 0);
  const hasRating = Number.isFinite(value) && value > 0;

  return (
    <View className="flex-row items-center" accessible accessibilityLabel={hasRating ? `${value.toFixed(1)} out of 5 stars` : 'Not rated yet'}>
      <Ionicons name="star" size={13} color="#e6a923" />
      <Text className="ml-1 text-xs font-semibold text-muted">{hasRating ? value.toFixed(1) : 'New'}</Text>
    </View>
  );
}
