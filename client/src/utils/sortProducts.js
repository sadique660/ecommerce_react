import { getDisplayPrice } from './productVariants';

const productPrice = (product) => Number(getDisplayPrice(product).price) || 0;
const productRating = (product) => Number(product?.rating ?? product?.averageRating) || 0;
const productDate = (product) => new Date(
  product?.createdAt || product?.created_at || product?.dateCreated || product?.updatedAt || 0
).getTime() || 0;

export const sortProducts = (products, sortBy) => {
  const sorted = [...products];

  switch (sortBy) {
    case 'Price: Low to High':
      return sorted.sort((a, b) => productPrice(a) - productPrice(b));
    case 'Price: High to Low':
      return sorted.sort((a, b) => productPrice(b) - productPrice(a));
    case 'Release Date':
      return sorted.sort((a, b) => productDate(b) - productDate(a));
    case 'Average Rating':
      return sorted.sort((a, b) => productRating(b) - productRating(a));
    case 'Featured':
      return sorted.sort((a, b) => Number(Boolean(b?.isFeatured ?? b?.featured)) - Number(Boolean(a?.isFeatured ?? a?.featured)));
    default:
      return sorted;
  }
};
