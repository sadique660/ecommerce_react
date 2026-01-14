import React, { useContext } from 'react'
import { CartContext } from '../../context/CartContext';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import './CartProducts.css'
import { Link } from 'react-router-dom';


const CartProducts = ({product}) => {
     const {cart, dispatch} = useContext(CartContext);
     const quantity = 1
     const Increase=(id)=>{
        const Index = cart.findIndex(p => p.id === id)
        console.log(cart[Index])
        if(cart[Index].quantity < 10 ){
            dispatch({type:"Increase", id})
            console.log("Hello "+id)
        }

    }
    const Decrease=(id)=>{
        const Index = cart.findIndex(p => p.id === id)
        if(cart[Index].quantity > 1 ){
            dispatch({type:"Decrease", id})
        }

    }
  return (
    <div className='d-flex border mt-4 p-3'>
        <div className='imgWrapper'>
            <Link to={`/product/details/${product.id}`}>
        <img src={product.images[0]} alt="" className='image' />
        </Link>
        </div>
        
        <div className="detail ">
            <h6>{product.name}</h6>
            <h6 className='description fs-12' >{product.description.substr(0,120)+'...'}</h6>
            <span className='d-flex'><h5 >Rs.{product.discountPrice}</h5> <h5 className='mr-auto'>Rs.{product.price}</h5> </span>
            <div className="buttons">
                <button className='' onClick={()=>Decrease(product.id)}><b>-</b></button>
                <button className=''><b>{quantity}</b></button>
                <button className='' onClick={()=>Increase(product.id)}><b>+</b></button>
            </div>
            <button className='btn btn-sm btn-danger btn_remove' onClick={()=>dispatch({type:"Remove", id:product.id})}><DeleteForeverIcon/></button>
        </div>
    
    </div>
  )
}

export default CartProducts
