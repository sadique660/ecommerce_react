import { createContext, useContext, useReducer } from "react";
//import { AppContext } from "./ProductContext";
import reducer from '../reducer/CartReducer';


 export const CartContext = createContext()

const ContextProvider = ({children}) => {
    const [cart, dispatch] = useReducer(reducer, [])
  return (
    <CartContext.Provider value={{cart, dispatch}}>
        {children}
    </CartContext.Provider>
  )
}

export default ContextProvider;  

const useCartContext = ()=>{
    return useContext(CartContext);
}

export { useCartContext, ContextProvider} ;