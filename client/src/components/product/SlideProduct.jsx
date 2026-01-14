import React, { useContext, useEffect, useState } from 'react'
import './SlideProduct.css'
import Product1 from '../../assets/images/products/P1.jpg'
import Product9 from '../../assets/images/products/P9.jpg'
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import {Link } from 'react-router-dom';
import axios from 'axios';
import Slider from "react-slick";


import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { MyContext } from '../../App';
const SlideProduct = (props) => {
  //https://dummyjson.com/products

  const context = useContext(MyContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [featuredProduct, setFeaturedProduct] = useState([]);

  useEffect(()=>{
    setLoading(true);
    setFeaturedProduct(featuredProduct);
    console.log("Dekho Feature prpd ko ..", props.featuredProduct)
    setLoading(false);
  },[])

   var settings = {
    
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        Fade:true,
        arrows:true,
        autoplay:3000,
        centerMode:false
        
      };

//{data ? data.map(e => <li>{e.title}</li>) : <p>No data</p>}

  return (
    <>
      {loading && (<h2>Loading...</h2>)}

      
     
      <div className="col-md-10 f1 d-flex align-items-center" >
         
                  
                        <Slider {...settings} className='p1 d-flex align-items-center'>
                            {
                              context.featuredProduct?.length !== 0 && context.featuredProduct?.map((item, index)=>{
                                return(
                                   <div className='item d-flex' key={index}>
                                <div className='productThumb'>
                                    <div className="imgWrapper">
                                        <Link>
                                        <img src={item.images[0]} alt="" className='w-100' />
                                        </Link>
                                    </div>
                                <div className="info">
                                    <span className='d-block catName'>{item.category.name}</span>
                                    <p className='tittle'><Link>{item.name.substr(0,20)+'...'} </Link> </p>

                                    <Rating name="half-rating-read" defaultValue={item.rating} precision={0.5} readOnly />
                                    <span className='brand d-block text-g'>By <Link>{item.brand}</Link></span>
                                        <div className='d-flex align-items-center'>
                                            <div className="d-flex align-items-center">
                                            <span className='price'>₹{item.price} </span> 
                                            <span className='oldPrice'>₹{item.discountPrice}(58% off)</span>
                                     </div>
            

         </div>
         <Button className='ml-auto'><ShoppingCartOutlinedIcon/>Add</Button>
       </div>
                         </div> 
                        </div> 
                                )
                              })
                         
                            }
                        </Slider>
              </div>  
    
        
   
      

      
    </>
  )
}

export default SlideProduct
