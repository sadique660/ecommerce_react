const quantity=1
export const TotalItem = (cart)=>{
    return cart.reduce((sum , product)=> sum + quantity, 0)

}
export const TotalPrice = (cart)=>{
    return cart.reduce((total , product)=> total + quantity * product.discountPrice, 0)

}
    

const CartReducer = (state, action) =>{
  const quantity=1
    switch (action.type) {
        case "Add":
            return[...state, action.product]  
            
        case "Remove":
            return state.filter(p => p.id !== action.id)

        case "Increase":
            const IndexInc = state.findIndex(p => p.id === action.id)
            //state[IndexInc].quantity +=1
            quantity=quantity+1
            return[...state]

        case "Decrease":
            const IndexDec = state.findIndex(p => p.id === action.id)
            //state[IndexDec].quantity -= 1
            quantity=quantity-1
            return[...state]
       
        default:
            state;
    }
}

export default CartReducer