const CartReducerAll = (state, action) =>{
    switch (action.type) {
        case "ADD":
            return[...state, action.product]
            
        case "REMOVE":

        case "INCREASE":

        case "DECREASE":


    
        default:
            state;
    }
}
export default CartReducerAll;