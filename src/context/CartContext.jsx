import { createContext, useContext, useEffect, useReducer } from "react";
import reducer from "../reducer/CartReducer";
import { fetchDataFromApi } from "../utils/Api";

export const CartContext = createContext();

//const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

const initialState = {
  myCart: [],
  TotalItem: 0,
  TotalPrice: 0,
  Shipping_fee: 500,
};

const ContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  

  // 🔹 Load cart from DB on app start
  useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) return;

  const user = JSON.parse(storedUser);

  const loadCart = async () => {
    try {
      fetchDataFromApi(`/api/cart?userId=${user.userId}`).then((res)=>{
          console.log("Cart from DB:", res);

          const cart = res.cart || res;
          dispatch({ type: "SET_CART", payload: cart });
          //alert("DATABASE CART FETCHED");
      });

      
      // ✅ Store in myCart (context)
      

    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  loadCart();
}, []);


  // 🔹 Sync cart to localStorage
  /*
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.myCart));
  }, [state.myCart]);
  */

  return (
    <CartContext.Provider value={{ ...state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

const useCartContext = () => useContext(CartContext);

export { useCartContext, ContextProvider };
//export  {ContextProvider};
