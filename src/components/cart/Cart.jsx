import React, { use, useContext, useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';
import './Cart.css'
import { CartContext } from '../../context/CartContext';
import CartProducts from './CartProducts';
import { TotalItem, TotalPrice, ShippingFee, Gst } from '../../reducer/CartReducer';
import { Link } from 'react-router-dom';
import { postData } from '../../utils/Api';
import empty_cart from '../../assets/images/empty_cart.png'
import { useCartContext } from "../../context/CartContext";
import { MyContext } from '../../App';


const Cart = () => {
  const [cartData, setCartData] = useState([]);
  //const {myCart} = useContext(CartContext);
  const { myCart } = useCartContext();
  console.log("data to stoe in cart db", myCart);
  const context = useContext(MyContext);
  useEffect(()=>{
      setCartData(myCart);
    },[myCart])
  
  const tt = TotalPrice(myCart)* (0.05).toFixed(2);
  const RoundValue = Math.round(tt);
  const grandTotal= (TotalPrice(myCart)+ShippingFee(myCart)+RoundValue);

  if (cartData.length === 0){
            return <div className='mt-4'>
                <center>
                  <h3>No Item in Cart</h3>
                  <img src={empty_cart} alt='' style={{width:"200px"}}/>
                </center>
              </div>
            
    }
    

  
  return (
    
    <div className='container'>
      <div className="row">
        <div className="col-8">
          <table className='w-100 mt-4 mb-2' >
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
          

          { cartData.map(p=>(
            
            <CartProducts product={p} />

          ))}


         
        </div>
        <div className="col-4">
          <div className=" mt-4 border p-4">
            <h6>Total Items : {TotalItem(myCart)}</h6>
            <h6>Total Price : {TotalPrice(myCart)}</h6>
             <h6>Shipping Fee : {ShippingFee(myCart)} </h6>
             
             <h6>GST ({Gst(myCart)+'%'}) : {RoundValue} </h6>
             <hr/>
             <h5>Grand Total : Rs. {grandTotal}</h5>
             <hr/>
            
           <Link to={context.isLogin ? "/checkout" : "/signin"}>
            <button className="btn btn-warning">
              Proceed to Checkout
            </button>
          </Link>

            
          </div>

        </div>
      </div>
    </div>   
    
  )
}

export default Cart
