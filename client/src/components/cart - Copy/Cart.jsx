import React, { useContext } from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';
import './Cart.css'
import { CartContext } from '../../context/CartContext';
import CartProducts from './CartProducts';
import { TotalItem, TotalPrice } from '../../reducer/CartReducer';
import { Link } from 'react-router-dom';



const Cart = () => {
  const {cart} = useContext(CartContext);
  console.log(cart);
  
  
  return (
    
    <div className='container'>
      <div className="row">
        <div className="col-8">
          {cart.map(p=>(
            <CartProducts product={p}/>
          ))}
        </div>
        <div className="col-4">
          <div className=" mt-4 border p-4">
            <h5>Total Items : {TotalItem(cart)}</h5>
            <h5>Total Price : {TotalPrice(cart)}</h5>
            <Link to='/myorders'>
            <button className='btn btn-warning'>Proceed to CheckOut</button>
            </Link>
          </div>

        </div>
      </div>
    </div>   
    
  )
}

export default Cart
