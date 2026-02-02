import React, { useEffect } from 'react'
import './OrderSuccess.css';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
    useEffect(()=>{
        scrollTo(0,0);
    },[])
  return (
    <div class="order-confirmation">
  <div class="checkmark-circle bounce">
    <svg class="checkmark" viewBox="0 0 52 52">
      <circle class="checkmark-circle-bg" cx="26" cy="26" r="25" fill="none"/>
      <path class="checkmark-check" fill="none" d="M14 27l7 7 16-16"/>
    </svg>
  </div>

  <h1>Payment Successful</h1>
  <p>Your order has been placed successfully.</p>

  


  <Link to='/' class="btn-home">Continue Shopping</Link>
</div>

  )
}

export default OrderSuccess
