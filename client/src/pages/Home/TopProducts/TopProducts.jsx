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
    <h5 className="mb-3">{props.tittle}</h5>

    {/* Repeating Item Block */}
    <div className="items d-flex align-items-center mb-3">
        <div className="img">
            <Link to="">
                <img src={Carrot} alt="product" className='w-100 rounded' />
            </Link>
        </div>
        
        <div className="info px-3">
            <Link to=""><h6 className="mb-1">Original Fresh Coffee Mate...</h6></Link>
            <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly size="small" />
            <div className="d-flex align-items-center mt-1">
                <span className='price'>₹849</span> 
                <span className='oldPrice ms-2'>₹1,999</span>
            </div>
        </div>
    </div>

    {/* ... Repeat for other items ... */}
</div>
  )
}

export default TopProducts
