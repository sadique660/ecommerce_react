// CartReducer.js

export const TotalItem = (cart = []) => {
  return cart.reduce((sum, product) => sum + (product.quantity || 1), 0);
};

export const TotalPrice = (cart = []) => {
  return cart.reduce(
    (total, product) =>
      total + (product.quantity || 1) * (product.price || 0),
    0
  );
};

export const ShippingFee = () => 500;
export const Gst = () => 5;

// small helper
const updateTotals = (state, newCart) => ({
  ...state,
  myCart: newCart,
  TotalItem: TotalItem(newCart),
  TotalPrice: TotalPrice(newCart),
});

// Cart rows come from Mongo with `_id` and `productId`; locally added rows
// may use `id`. Resolve all supported keys consistently.
const sameCartItem = (item, id) =>
  [item?._id, item?.id, item?.productId].some(
    (key) => key != null && String(key) === String(id)
  );

const sameVariant = (left, right) =>
  String(left?.variantId || left?.variantLabel || '') === String(right?.variantId || right?.variantLabel || '');

const CartReducer = (state, action) => {
  switch (action.type) {
    case "Add": {
      const product = action.product;
      const productId = String(product?.productId ?? product?._id ?? product?.id ?? '');
      if (!productId) return state;
      const variantId = String(product?.variantId || '');
      const variantKey = variantId || String(product?.variantLabel || '');

      const quantityToAdd = Math.max(1, Number(action.quantity) || 1);
      const existing = state.myCart.find((item) =>
        String(item.productId ?? item._id ?? item.id) === productId && String(item.variantId || item.variantLabel || '') === variantKey
      );
      const image = product.images?.[0] || product.image || '';
      const price = Number(product.discountPrice) > 0 ? product.discountPrice : product.price;
      const cartItem = {
        ...product,
        productId,
        productTitle: product.productTitle || product.name || product.product?.name || '',
        name: product.name || product.productTitle || '',
        vendorId: product.vendorId || product.product?.vendorId || '',
        variantId,
        variantLabel: product.variantLabel || '',
        cartItemId: existing?.cartItemId || product.cartItemId || '',
        regularPrice: Number(product.regularPrice ?? product.price) || 0,
        countInStock: Number(product.countInStock) || 0,
        price: Number(price) || 0,
        image,
        quantity: (existing?.quantity || 0) + quantityToAdd,
      };

      const updatedCart = existing
        ? state.myCart.map((item) => String(item.productId ?? item._id ?? item.id) === productId && String(item.variantId || item.variantLabel || '') === variantKey ? cartItem : item)
        : [...state.myCart, cartItem];
      return updateTotals(state, updatedCart);
}

    /*
    case "SET_CART": {
      const newCart = action.payload || [];
      return updateTotals(state, newCart);
      } */
    case "SET_CART":
      return updateTotals(state, Array.isArray(action.payload)
        ? action.payload.map((item) => ({ ...item, cartItemId: item.cartItemId || item._id || item.id || '' }))
        : []);

    case "SYNC_CART_ITEM": {
      const productId = String(action.productId || '');
      const variantId = String(action.variantId || action.variantLabel || '');
      return updateTotals(state, state.myCart.map((item) =>
        String(item.productId ?? item._id ?? item.id) === productId && String(item.variantId || item.variantLabel || '') === variantId
          ? { ...item, cartItemId: action.cartItemId }
          : item
      ));
    }

    case "CLEAR_CART":
      return updateTotals(state, []);

    case "Remove": {
      const newCart = state.myCart.filter((p) => {
        if (!sameCartItem(p, action.id)) return true;
        if (!action.matchVariant) return false;
        const itemVariant = String(p.variantId || p.variantLabel || '');
        const actionVariant = String(action.variantId || action.variantLabel || '');
        return itemVariant !== actionVariant;
      });
      return updateTotals(state, newCart);
    }

    case "Restore": {
      const productId = action.item?.productId ?? action.item?._id ?? action.item?.id;
      if (!action.item || state.myCart.some((item) => sameCartItem(item, productId) && sameVariant(item, action.item))) {
        return state;
      }
      return updateTotals(state, [...state.myCart, action.item]);
    }

    case "Increase": {
      const newCart = state.myCart.map((p) =>
        sameCartItem(p, action.id) && (!action.matchVariant || sameVariant(p, action))
          ? { ...p, quantity: (p.quantity || 1) + 1 }
          : p
      );
      return updateTotals(state, newCart);
    }

    case "Decrease": {
      const newCart = state.myCart.map((p) =>
        sameCartItem(p, action.id) && (!action.matchVariant || sameVariant(p, action))
          ? { ...p, quantity: Math.max((p.quantity || 1) - 1, 1) }
          : p
      );
      return updateTotals(state, newCart);
    }

    default:
      return state;
  }
};

export default CartReducer;
