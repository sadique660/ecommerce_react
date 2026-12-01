import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:4000',
  // Render free instances can take a while to wake from sleep.
  timeout: 90000,
  headers: { Accept: 'application/json' },
});

export type Product = {
  _id: string; name: string; price?: number; discountPrice?: number;
  images?: string[]; categoryName?: string; brand?: string; countInStock?: number;
  description?: string; rating?: number; discount?: number;
  productSIZE?: string[]; productWEIGHT?: string[]; productRAMS?: string[];
  variants?: { _id?: string; label: string; price: number; discountPrice?: number; countInStock?: number; isDefault?: boolean }[];
};
export type Category = { _id: string; name?: string; catName?: string; image?: string; catImg?: string };
export type ProductReview = { _id: string; userName: string; rating: number; comment: string; dateCreated: string };
export type ProductReviewList = { reviewList: ProductReview[]; averageRating: number; reviewCount: number };
export type SavedAddress = { fullName: string; country: string; addressLine1: string; addressLine2?: string; city?: string; state?: string; pincode: string; phoneNumber?: string; email?: string };
export type OrderStatusEvent = { status: string; updatedAt: string };
export type OrderProduct = { _id: string; productId: string; productTitle: string; quantity: number; price: number; total: number; image?: string; status?: string; statusHistory?: OrderStatusEvent[] };
export type Order = { _id: string; paymentId: string; name: string; address: string; pincode: number | string; amount: number; status: string; date: string; products: OrderProduct[] };

export async function getProducts() {
  const { data } = await api.get('/api/products/');
  return (data?.productList || []) as Product[];
}
export async function getProductsByCategory(categoryName: string) {
  const { data } = await api.get('/api/products/', { params: { categoryName } });
  return (data?.productList || []) as Product[];
}
export async function getProductsByCategoryId(categoryId: string) {
  const { data } = await api.get('/api/products/', { params: { categoryId } });
  return (data?.productList || []) as Product[];
}
export async function getCategories() {
  const { data } = await api.get('/api/category/');
  return (data?.categoryList || []) as Category[];
}
export async function getFeatured() {
  const { data } = await api.get('/api/products/featured');
  return (Array.isArray(data) ? data : []) as Product[];
}
export async function getProductReviews(productId: string) {
  const { data } = await api.get(`/api/reviews/product/${productId}`);
  return data as ProductReviewList;
}
export async function saveProductReview(productId: string, rating: number, comment: string, token: string) {
  const { data } = await api.post(`/api/reviews/product/${productId}`, { rating, comment }, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data as ProductReview;
}
export async function getSavedAddress(userId: string, token: string) {
  try {
    const { data } = await api.get(`/api/address/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
    return data as SavedAddress;
  } catch (error: any) {
    if (error?.response?.status === 404) return null;
    throw error;
  }
}
export async function saveAddress(userId: string, address: SavedAddress, token: string) {
  const { data } = await api.put(`/api/address/${userId}`, address, { headers: { Authorization: `Bearer ${token}` } });
  return data as SavedAddress;
}
export async function getOrders(userId: string, token: string) {
  const { data } = await api.get(`/api/order/user/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
  return data as Order[];
}
export async function getOrder(orderId: string) {
  const { data } = await api.get(`/api/order/${orderId}`);
  return data as Order;
}
export async function signIn(email: string, password: string) {
  // A sleeping Render instance may drop the first connection while it wakes.
  for (let attempt = 0; ; attempt += 1) {
    try {
      const { data } = await api.post('/api/user/signin', { email, password });
      return data;
    } catch (error) {
      if (attempt > 0 || !axios.isAxiosError(error) || error.response) throw error;
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
}
export async function signUp(name: string, phone: string, email: string, password: string) {
  const { data } = await api.post('/api/user/signup', { name, phone, email, password });
  return data;
}
