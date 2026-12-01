import React, {  createContext, useReducer } from 'react'
import Reducer from '../reducer/CartReducerAll'


 export const CartContext = createContext();

const CartContextAll = ({Children}) => {
    const [cart, dispatch] = useReducer(Reducer, [])
  return (
    <CartContextAll.Provider value={{cart, dispatch}}>
        {Children}

    </CartContextAll.Provider>
  )
}

export default CartContextAll 
