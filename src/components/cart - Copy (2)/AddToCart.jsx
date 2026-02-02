import React from 'react'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { CartContext, useCartContext } from '../../context/CartContext';
import { Link } from 'react-router-dom';


const AddToCart = ({product}) => {
    const {dispatch} = useContext(CartContext); 
    const {addToCart} = useCartContext(); 
    const {id } = product;
    //console.log(product);
   

  return (
    <>
    <Link to="/Cart">
    <button className='btn_addtocart'  onClick={()=>dispatch({type:"Add", product})}>
      
    <ShoppingCartOutlinedIcon/>Add to Cart</button></Link>
    </>
  )
}

export default AddToCart
