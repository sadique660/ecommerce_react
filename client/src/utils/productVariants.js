export const productHasVariants = (product) => {
  if (Array.isArray(product?.variants) && product.variants.length > 0) return true;

  const category = product?.category?.name || product?.categoryName;
  if (category === 'Fashion') return Boolean(product?.productSIZE?.length);
  if (category === 'Grocery') return Boolean(product?.productWEIGHT?.length);
  if (category === 'Electronics') return Boolean(product?.productRAMS?.length);
  return false;
};

export const getDefaultVariant = (product) => {
  const variants = Array.isArray(product?.variants) ? product.variants : [];
  if (variants.length) return variants.find((variant) => variant.isDefault) || variants[0];
  const category = product?.category?.name || product?.categoryName;
  const labels = category === 'Fashion' ? product?.productSIZE
    : category === 'Grocery' ? product?.productWEIGHT
      : category === 'Electronics' ? product?.productRAMS : [];
  return labels?.[0] ? { label: labels[0], price: product.price, discountPrice: product.discountPrice, countInStock: product.countInStock } : null;
};

export const getDisplayPrice = (product) => {
  const variant = getDefaultVariant(product);
  const regularPrice = Number(variant?.price ?? product?.price) || 0;
  const salePrice = Number(variant?.discountPrice ?? product?.discountPrice) || 0;
  return { variant, regularPrice, price: salePrice > 0 ? salePrice : regularPrice };
};
