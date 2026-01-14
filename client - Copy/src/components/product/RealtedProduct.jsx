import React, { useEffect, useState } from 'react'
import './SlideProduct.css'
import Product1 from '../../assets/images/products/P1.jpg'
import Product9 from '../../assets/images/products/P9.jpg'
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import {Link } from 'react-router-dom';
import axios from 'axios';
import Slider from "react-slick";
import './RelatedProduct.css'

import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
const RelatedProduct = () => {
  //https://dummyjson.com/products

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    setLoading(true);
    axios({
      method:"GET",
      url:'https://fakestoreapi.com/products',
    }).then(res =>{
      console.log(res.data);
      setData(res.data);
    }).catch(e=>console.log(e))
    .finally(()=>setLoading(false));
  },[])

   var settings = {
    
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 5,
        Fade:true,
        arrows:true,
        autoplay:5000,
        centerMode:false
        
      };

//{data ? data.map(e => <li>{e.title}</li>) : <p>No data</p>}

  return (
    <>
      {loading && (<h2>Loading...</h2>)}

      
     
      <div className="col-md-12 f1 d-flex align-items-center" >
         
                  
                        <Slider {...settings} className='p1 d-flex align-items-center'>
                             {
                         data.map(e => 
                            <div className='item d-flex'>
                                <div className='productThumb'>
                                    <div className="imgWrapper">
                                        <Link>
                                        <img src={e.image} alt="" className='w-100' />
                                        </Link>
                                    </div>
                                <div className="info">
                                    <span className='d-block catName'>{e.category}</span>
                                    <p className='tittle'><Link>{e.title} </Link> </p>

                                    <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
                                    <span className='brand d-block text-g'>By <Link>Amazon Brand</Link></span>
                                        <div className='d-flex align-items-center'>
                                            <div className="d-flex align-items-center">
                                            <span className='price'>₹849 </span> 
                                            <span className='oldPrice'>₹1,999 (58% off)</span>
                                     </div>
            

         </div>
         <Button className='ml-auto'><ShoppingCartOutlinedIcon/>Add</Button>
       </div>
                         </div> 
                        </div> 
                         )
                        }
                        </Slider>
              </div>  
    
        
   
      

      
    </>
  )
}

export default RelatedProduct
