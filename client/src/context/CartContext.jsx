import { createContext, useContext, useEffect, useReducer } from "react";
import reducer from "../reducer/CartReducer";
import { fetchDataFromApi } from "../utils/Api";

export const CartContext = createContext();

const emptyState = {
  myCart: [],
  TotalItem: 0,
  TotalPrice: 0,
  Shipping_fee: 500,
};

const ContextProvider = ({ children }) => {
  const storedUser = localStorage.getItem("user");
  let userId = null;
  try {
    userId = storedUser ? JSON.parse(storedUser)?.userId : null;
  } catch (error) {
    console.error("Could not read the saved user:", error);
  }
  const storageKey = `cart:${userId || "guest"}`;
  const [state, dispatch] = useReducer(reducer, storageKey, (key) => {
    try {
      const savedCart = JSON.parse(localStorage.getItem(key) || "[]");
      return reducer(emptyState, {
        type: "SET_CART",
        payload: Array.isArray(savedCart) ? savedCart : [],
      });
    } catch (error) {
      console.error("Could not restore the saved cart:", error);
      return emptyState;
    }
  });

  // 🔹 Load cart from DB on app start
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state.myCart));
  }, [state.myCart]);

  useEffect(() => {
    if (!userId) return;

    let cancelled = false;
    const loadCart = async () => {
      try {
        const response = await fetchDataFromApi(
          `/api/cart?userId=${encodeURIComponent(userId)}`
        );
        const cart = Array.isArray(response)
          ? response
          : Array.isArray(response?.cart)
            ? response.cart
            : null;

        // Some deployments return an empty server cart even though a saved
        // browser cart exists (for example, if the user id differs). Keep
        // those saved items instead of clearing the cart on refresh.
        if (!cancelled && cart) {
          let savedCart = [];
          try {
            const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
            savedCart = Array.isArray(parsed) ? parsed : [];
          } catch {
            savedCart = [];
          }
          dispatch({
            type: "SET_CART",
            payload: cart.length > 0 || savedCart.length === 0 ? cart : savedCart,
          });
        }
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };

    loadCart();
    return () => {
      cancelled = true;
    };
  }, [storageKey, userId]);

  return (
    <CartContext.Provider value={{ ...state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

const useCartContext = () => useContext(CartContext);

export { useCartContext, ContextProvider };
//export  {ContextProvider};
