import React, { useRef, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, RootState, toggleWishlist } from '../../src/store';
import ProductRating from '../../src/components/ProductRating';
import { getProductReviews, getProducts, getProductsByCategory, Product, saveProductReview } from '../../src/services/api';

function RelatedProductCard({ item }: { item: Product }) {
  const dispatch = useDispatch();
  const saved = useSelector((state: RootState) => state.shop.wishlist.some((entry) => entry.id === item._id));
  const price = Number(item.discountPrice || item.price || 0);
  const cartItem = { id: item._id, name: item.name, price, image: item.images?.[0] };
  return <View className="mb-3 w-[48.5%] overflow-hidden rounded-3xl border border-[#edf0ed] bg-white">
    <TouchableOpacity onPress={() => router.push({ pathname: '/product/[id]', params: { id: item._id } })} className="h-40 bg-[#f1f5f1]">
      {item.images?.[0] ? <Image source={{ uri: item.images[0] }} className="h-full w-full" resizeMode="cover" /> : <View className="flex-1 items-center justify-center"><Ionicons name="bag-outline" size={32} color="#8ba395" /></View>}
      <TouchableOpacity accessibilityLabel={saved ? 'Remove from wishlist' : 'Add to wishlist'} onPress={() => dispatch(toggleWishlist(cartItem))} className="absolute right-2 top-2 h-9 w-9 items-center justify-center rounded-full bg-white/95"><Ionicons name={saved ? 'heart' : 'heart-outline'} size={19} color={saved ? '#e34d67' : '#53645a'} /></TouchableOpacity>
    </TouchableOpacity>
    <View className="p-3"><Text numberOfLines={1} onPress={() => router.push({ pathname: '/product/[id]', params: { id: item._id } })} className="text-sm font-semibold text-ink">{item.name}</Text><View className="mt-1"><ProductRating rating={item.rating} /></View><View className="mt-2 flex-row items-center justify-between"><Text className="font-extrabold text-ink">₹{price}</Text><TouchableOpacity accessibilityLabel="Add to bag" onPress={() => dispatch(addToCart(cartItem))} className="h-9 w-9 items-center justify-center rounded-full bg-[#e9f7ef]"><Ionicons name="add" size={21} color="#168451" /></TouchableOpacity></View></View>
  </View>;
}

export default function ProductDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: products = [], isLoading, isError } = useQuery({ queryKey: ['products'], queryFn: getProducts });
  const product = products.find((item) => item._id === id);
  const relatedQuery = useQuery({
    queryKey: ['related-products', product?.categoryName],
    queryFn: () => getProductsByCategory(product!.categoryName!),
    enabled: Boolean(product?.categoryName),
  });
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const token = useSelector((state: RootState) => state.shop.token);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const reviewsQuery = useQuery({ queryKey: ['product-reviews', id], queryFn: () => getProductReviews(id), enabled: Boolean(id) });
  const submitReview = useMutation({
    mutationFn: () => saveProductReview(id, reviewRating, reviewComment.trim(), token),
    onSuccess: async () => {
      setReviewComment('');
      await queryClient.invalidateQueries({ queryKey: ['product-reviews', id] });
      await queryClient.invalidateQueries({ queryKey: ['products'] });
      Alert.alert('Review saved', 'Thanks for sharing your feedback.');
    },
    onError: (error: any) => Alert.alert('Could not save review', error?.response?.data?.message || 'Please try again.'),
  });
  const { width } = useWindowDimensions();
  const imagePager = useRef<ScrollView>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  if (isLoading) return <View className="flex-1 items-center justify-center bg-canvas"><ActivityIndicator size="large" color="#168451" /></View>;
  if (isError || !product) return <View className="flex-1 items-center justify-center bg-canvas px-7"><Text className="text-lg font-bold text-ink">Product not found</Text><TouchableOpacity onPress={() => router.back()} className="mt-4 rounded-2xl bg-brand px-5 py-3"><Text className="font-bold text-white">Go back</Text></TouchableOpacity></View>;
  const images = product.images || [];
  const normalizeCategory = (value?: string) => (value || '').trim().toLowerCase();
  const relatedSource = product.categoryName ? relatedQuery.data || [] : products;
  const relatedProducts = relatedSource.filter((item) => item._id !== product._id && (
    product.categoryName
      ? normalizeCategory(item.categoryName) === normalizeCategory(product.categoryName)
      : Boolean(product.brand && item.brand?.toLowerCase() === product.brand.toLowerCase())
  ));
  const image = images[selectedImage] || images[0];
  const optionGroups: [string, string[] | undefined][] = [['Size', product.productSIZE], ['Weight', product.productWEIGHT], ['RAM', product.productRAMS]];
  const selectedLabel = selectedOptions.Variant || selectedOptions.Size || selectedOptions.Weight || selectedOptions.RAM;
  const normalizedLabel = (value: string) => value.replace(/\s+/g, '').toLowerCase();
  const matchingVariant = selectedLabel ? product.variants?.find((variant) => normalizedLabel(variant.label) === normalizedLabel(selectedLabel)) : undefined;
  const price = Number(matchingVariant?.discountPrice || matchingVariant?.price || product.discountPrice || product.price || 0);
  const stock = matchingVariant?.countInStock ?? product.countInStock ?? 0;
  const cartItem = { id: product._id, name: selectedLabel ? `${product.name} (${selectedLabel})` : product.name, price, image };
  return <View className="flex-1 bg-canvas"><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
    <View className="relative h-[390px] bg-[#edf3ef]">{images.length ? <ScrollView ref={imagePager} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={(event) => setSelectedImage(Math.round(event.nativeEvent.contentOffset.x / width))}>{images.map((uri, index) => <Image key={`${uri}-${index}`} source={{ uri }} style={{ width, height: 390 }} resizeMode="cover" />)}</ScrollView> : <View className="flex-1 items-center justify-center"><Ionicons name="bag-outline" size={60} color="#8ba395" /></View>}<TouchableOpacity onPress={() => router.back()} className="absolute left-5 top-14 h-11 w-11 items-center justify-center rounded-full bg-white/95"><Ionicons name="arrow-back" size={21} color="#26352c" /></TouchableOpacity></View>
    {images.length > 1 && <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12 }}>{images.map((uri, index) => <TouchableOpacity key={`${uri}-${index}`} onPress={() => { setSelectedImage(index); imagePager.current?.scrollTo({ x: index * width, animated: true }); }} className={`mr-2 h-[70px] w-[70px] overflow-hidden rounded-xl border-2 ${selectedImage === index ? 'border-brand' : 'border-white'}`}><Image source={{ uri }} className="h-full w-full" resizeMode="cover" /></TouchableOpacity>)}</ScrollView>}
    <View className="-mt-5 rounded-t-[28px] bg-canvas px-5 pt-6"><Text className="text-[10px] font-bold tracking-[1.3px] text-brand">{product.brand || 'SHOPSTICK'}</Text><Text className="mt-2 text-xl font-black text-ink">{product.name}</Text><View className="mt-3 flex-row items-center"><Text className="text-xl font-black text-ink">₹{price}</Text>{matchingVariant?.price && matchingVariant.price > price ? <Text className="ml-3 text-sm text-muted line-through">₹{matchingVariant.price}</Text> : !matchingVariant && product.discountPrice && product.price && product.discountPrice < product.price ? <Text className="ml-3 text-sm text-muted line-through">₹{product.price}</Text> : null}</View><View className="mt-4 flex-row items-center"><Ionicons name="star" size={17} color="#e6a923" /><Text className="ml-1 text-xs font-bold text-ink">{product.rating || 'New'}</Text><Text className="ml-3 text-xs text-muted">{stock} in stock</Text></View>
      {product.variants?.length ? <View className="mt-6"><Text className="mb-3 text-base font-extrabold text-ink">Options</Text><View className="flex-row flex-wrap">{product.variants.map((option) => <TouchableOpacity key={option._id || option.label} onPress={() => setSelectedOptions({ ...selectedOptions, Variant: option.label })} className={`mb-2 mr-2 rounded-xl border px-4 py-2 ${selectedOptions.Variant === option.label ? 'border-brand bg-[#e5f5e9]' : 'border-[#dce5de] bg-white'}`}><Text className="text-sm font-semibold text-ink">{option.label}</Text></TouchableOpacity>)}</View></View> : null}
      {optionGroups.map(([label, values]) => values?.length ? <View key={label} className="mt-5"><Text className="mb-3 text-base font-extrabold text-ink">{label}</Text><View className="flex-row flex-wrap">{values.map((value) => <TouchableOpacity key={value} onPress={() => setSelectedOptions({ ...selectedOptions, [label]: value })} className={`mb-2 mr-2 rounded-xl border px-4 py-2 ${selectedOptions[label] === value ? 'border-brand bg-[#e5f5e9]' : 'border-[#dce5de] bg-white'}`}><Text className="text-sm font-semibold text-ink">{value}</Text></TouchableOpacity>)}</View></View> : null)}
      <Text className="mt-6 text-lg font-extrabold text-ink">Description</Text><Text className="mt-2 text-base leading-6 text-muted">{product.description || 'A lovely find, selected for your everyday style.'}</Text>{product.categoryName ? <View className="mt-5 flex-row"><Text className="text-sm font-semibold text-muted">Category: </Text><Text className="text-sm font-semibold text-ink">{product.categoryName}</Text></View> : null}
      <View className="mt-7 border-t border-[#e3eae4] pt-5">
        <Text className="text-lg font-extrabold text-ink">Ratings & Reviews</Text>
        {reviewsQuery.isLoading ? <ActivityIndicator className="mt-4 self-start" color="#168451" /> : <View className="mt-2 flex-row items-center"><Ionicons name="star" size={19} color="#e6a923" /><Text className="ml-1 font-extrabold text-ink">{reviewsQuery.data?.reviewCount ? reviewsQuery.data.averageRating.toFixed(1) : 'No ratings yet'}</Text><Text className="ml-2 text-sm text-muted">({reviewsQuery.data?.reviewCount || 0} {reviewsQuery.data?.reviewCount === 1 ? 'review' : 'reviews'})</Text></View>}
        {reviewsQuery.isError ? <Text className="mt-3 text-sm text-muted">Reviews couldn’t be loaded. Pull to refresh or try again later.</Text> : null}
        {reviewsQuery.data?.reviewList.map((review) => <View key={review._id} className="mt-4 rounded-2xl bg-white p-4"><View className="flex-row items-center justify-between"><Text className="font-bold text-ink">{review.userName}</Text><View className="flex-row items-center"><Ionicons name="star" size={15} color="#e6a923" /><Text className="ml-1 text-sm font-bold text-ink">{review.rating}</Text></View></View><Text className="mt-2 text-sm leading-5 text-muted">{review.comment}</Text><Text className="mt-2 text-xs text-muted">{new Date(review.dateCreated).toLocaleDateString()}</Text></View>)}
        {token ? <View className="mt-5 rounded-2xl bg-white p-4"><Text className="font-bold text-ink">Write a review</Text><View className="mt-3 flex-row">{[1, 2, 3, 4, 5].map((rating) => <TouchableOpacity key={rating} accessibilityLabel={`Rate ${rating} stars`} onPress={() => setReviewRating(rating)} className="mr-2"><Ionicons name={rating <= reviewRating ? 'star' : 'star-outline'} size={25} color="#e6a923" /></TouchableOpacity>)}</View><TextInput value={reviewComment} onChangeText={setReviewComment} placeholder="Share your experience with this product" multiline maxLength={2000} className="mt-3 min-h-24 rounded-xl border border-[#e3eae4] px-3 py-3 text-sm text-ink" textAlignVertical="top" /><TouchableOpacity disabled={submitReview.isPending || !reviewComment.trim()} onPress={() => submitReview.mutate()} className={`mt-3 h-11 items-center justify-center rounded-xl ${submitReview.isPending || !reviewComment.trim() ? 'bg-[#a8d9bf]' : 'bg-brand'}`}><Text className="font-bold text-white">{submitReview.isPending ? 'Submitting…' : 'Submit review'}</Text></TouchableOpacity></View> : <TouchableOpacity onPress={() => router.push('/auth')} className="mt-5 rounded-2xl bg-white p-4"><Text className="font-semibold text-brand">Sign in to write a review</Text></TouchableOpacity>}
      </View>
      <View className="mt-7 border-t border-[#e3eae4] pt-5">
        <Text className="text-xl font-extrabold text-ink">You may also like</Text>
        <Text className="mb-4 mt-1 text-sm text-muted">More from this collection</Text>
        {product.categoryName && relatedQuery.isLoading ? <ActivityIndicator className="my-5" color="#168451" /> : relatedProducts.length ? <View className="flex-row flex-wrap justify-between">{relatedProducts.map((item) => <RelatedProductCard key={item._id} item={item} />)}</View> : <Text className="rounded-2xl bg-white p-4 text-sm text-muted">No similar products are available yet.</Text>}
      </View></View>
  </ScrollView><View className="flex-row border-t border-[#e8eee9] bg-white p-4"><TouchableOpacity onPress={() => { dispatch(addToCart(cartItem)); router.push('/(tabs)/cart'); }} className="mr-3 h-14 flex-1 flex-row items-center justify-center rounded-2xl border border-brand bg-white"><Ionicons name="bag-add-outline" size={20} color="#168451" /><Text className="ml-2 font-bold text-brand">Add to bag</Text></TouchableOpacity><TouchableOpacity onPress={() => { dispatch(addToCart(cartItem)); router.push('/checkout'); }} className="h-14 flex-1 items-center justify-center rounded-2xl bg-brand"><Text className="font-bold text-white">Buy Now</Text></TouchableOpacity></View></View>;
}
