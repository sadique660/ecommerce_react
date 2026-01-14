import React from 'react'
import './TopProducts.css'
import Banana from '../../../assets/images/banana.png'
import Orange from '../../../assets/images/orange.jpg'
import Carrot from '../../../assets/images/carrot.png'
import { Link } from 'react-router-dom'
import Rating from '@mui/material/Rating';

const TopProducts = (props) => {
  return (
    <div className='topSellingBox'>
      <h5>{props.tittle}</h5>
      <div className="items d-flex align-items-center">
         <div className="img">
            <Link to="">
            <img src={Carrot} alt="" />
            </Link>
        </div>
        
        <div className="info px-3">
            <Link to=""><h6>Original Fresh Cofee Mate Corner</h6></Link>
            <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
            <div className="d-flex align-items-center">
               <span className='price w-30'>₹849 </span> 
               <span className='oldPrice w-70'>₹1,999 (58% off)</span>
            </div>
        </div>

      </div>


      <div className="items d-flex align-items-center">
         <div className="img">
            <Link to="">
            <img src={Carrot} alt="" />
            </Link>
        </div>
        
        <div className="info px-3">
            <Link to=""><h6>Original Fresh Cofee Mate Corner</h6></Link>
            <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
            <div className="d-flex align-items-center">
               <span className='price w-30'>₹849 </span> 
               <span className='oldPrice w-70'>₹1,999 (58% off)</span>
            </div>
        </div>

      </div>


<div className="items d-flex align-items-center">
         <div className="img">
            <Link to="">
            <img src={Carrot} alt="" />
            </Link>
        </div>
        
        <div className="info px-3">
            <Link to=""><h6>Original Fresh Cofee Mate Corner</h6></Link>
            <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
            <div className="d-flex align-items-center">
               <span className='price w-30'>₹849 </span> 
               <span className='oldPrice w-70'>₹1,999 (58% off)</span>
            </div>
        </div>

      </div>
      



      
      
    </div>
  )
}

export default TopProducts
