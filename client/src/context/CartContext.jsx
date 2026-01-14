import { createContext, useContext, useEffect, useReducer } from "react";
import reducer from "../reducer/CartReducer";
import { fetchDataFromApi } from "../utils/Api";
import { MyContext } from "../App"; // we'll talk about this below

export const CartContext = createContext();

const ContextProvider = ({ children }) => {
  // ✅ Use MyContext here
  const context = useContext(MyContext);

  const initialState = {
    myCart: context?.cartItems || [], // initial from MyContext or empty
    TotalItem: 0,
    TotalPrice: 0,
    Shipping_fee: 500,
    
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  // ✅ 1) Load cart from API once on mount
  useEffect(() => {
   const user = JSON.parse(localStorage.getItem("user"))
    const loadCart = async () => {
      try {
        const res = await fetchDataFromApi(`/api/cart/?userId=${user?.userId}`);
        // assuming res is an array of products
        dispatch({ type: "SET_CART", payload: res });
        console.log("Cart from API:", res);
      } catch (err) {
        console.error("Error fetching cart:", err);
      }
    };

    loadCart();
  }, []); // 👈 only once

  // ✅ 2) Optional: sync cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(state.myCart));
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  }, [state.myCart]);

  return (
    <CartContext.Provider value={{ ...state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

const useCartContext = () => useContext(CartContext);

export { useCartContext, ContextProvider };
export default ContextProvider;
