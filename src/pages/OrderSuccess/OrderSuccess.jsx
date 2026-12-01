import React, { useEffect } from 'react'
import './OrderSuccess.css';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
    useEffect(()=>{
        scrollTo(0,0);
    },[])
  return (
    <div className="order-confirmation">
  <div className="checkmark-circle bounce">
    <svg className="checkmark" viewBox="0 0 52 52">
      <circle className="checkmark-circle-bg" cx="26" cy="26" r="25" fill="none"/>
      <path className="checkmark-check" fill="none" d="M14 27l7 7 16-16"/>
    </svg>
  </div>

  <h1>Payment Successful</h1>
  <p>Your order has been placed successfully.</p>

  


  <div className="order-success-actions">
    <Link to='/orders' className="btn-home">View My Orders</Link>
    <Link to='/' className="btn-home">Continue Shopping</Link>
  </div>
</div>

  )
}

export default OrderSuccess
