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
          <table className='w-100 mt-4' >
           <thead className="thead-dark">
            <tr className="header-tr text-center">
                <th className="header_th" style={{ width: "220px" }}>Product</th>
                <th className="header_th" style={{ width: "100px" }}>Unit Price</th>
                <th className="header_th" style={{ width: "120px" }}>Quantity</th>
                <th className="header_th" style={{ width: "100px" }}>Sub Total</th>
                <th className="header_th" style={{ width: "80px" }}>Remove</th>
            </tr>
        </thead>
        </table>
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
