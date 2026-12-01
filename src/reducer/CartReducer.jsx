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

const CartReducer = (state, action) => {
  switch (action.type) {
    case "Add": {
  const product = action.product;

  const existing = state.myCart.find(
    item => item.productId === product._id
  );

  let updatedCart;

  const image =
    product.images && product.images.length > 0
      ? product.images[0]
      : product.image || ""; // fallback

  if (existing) {
    updatedCart = state.myCart.map(item =>
      item.productId === product._id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  } else {
    updatedCart = [
      ...state.myCart,
      {
        productId: product._id,
        name: product.name,
        price: product.price,
        image,              // ✅ ALWAYS defined (string)
        quantity: 1,
      },
    ];
  }

  return updateTotals(state, updatedCart);
}

    /*
    case "SET_CART": {
      const newCart = action.payload || [];
      return updateTotals(state, newCart);
      } */
     case "SET_CART":
    return {
    ...state,
      myCart: action.payload,
    };

    case "Remove": {
      const newCart = state.myCart.filter((p) => p.id !== action.id);
      return updateTotals(state, newCart);
    }

    case "Increase": {
      const newCart = state.myCart.map((p) =>
        p.id === action.id
          ? { ...p, quantity: (p.quantity || 1) + 1 }
          : p
      );
      return updateTotals(state, newCart);
    }

    case "Decrease": {
      const newCart = state.myCart.map((p) =>
        p.id === action.id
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