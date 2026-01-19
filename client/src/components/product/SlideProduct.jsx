import React, { useContext, useEffect, useState } from 'react'
import './SlideProduct.css'
import Product1 from '../../assets/images/products/P1.jpg'
import Product9 from '../../assets/images/products/P9.jpg'
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import {Link } from 'react-router-dom';
import axios from 'axios';
import Slider from "react-slick";
import { LazyLoadImage } from 'react-lazy-load-image-component';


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
        slidesToShow: context.windowWidth <  720 ? 2.3 : 4,
        Fade:false,
        arrows: context.windowWidth <  720 ? false : true,
        autoplay: context.windowWidth <  720 ? false : 3000,
        centerMode:false
        
      };

//{data ? data.map(e => <li>{e.title}</li>) : <p>No data</p>}

  return (
    <>
      {loading && (<h2>Loading...</h2>)}

     
     
      <div className="col-md-10 f1 d-flex align-items-center" >
         
                  
                        <Slider {...settings} className='featuredSlider p-0'>
    {context.featuredProduct?.length !== 0 && context.featuredProduct?.map((item, index) => {
        return (
            /* Using p-0 and a border-end to create a clean grid look with no gaps */
            <div className="col border" key={index}>
                    <div className='productThumb' style={{ border: 'none' }}> {/* Remove individual thumb border to prevent double borders */}
                        <div className="imgWrapper">
                            <Link to={`/product/details/${item.id}`}>
                                <LazyLoadImage className='w-100' src={item.images[0]} effect="blur" />
                            </Link>
                        </div>
                        
                        <div className="info p-2">
                            <span className='d-block catName'>{item.category.name}</span>
                            <p className='tittle'>
                                <Link>{item?.name?.length > 20 ? item?.name?.slice(0, 20) + "..." : item?.name}</Link>
                            </p>
                            <Rating name="half-rating-read" defaultValue={item.rating} precision={0.5} readOnly size="small" />
                            
                            <div className='d-flex align-items-center justify-content-between mt-2'>
                                <div className="priceWrapper">
                                    <span className='price'>₹{item.discountPrice}</span>
                                    <span className='oldPrice d-none d-sm-inline ms-1'>₹{item.price}</span>
                                </div>
                                <Button className='addBtn' onClick={() => { /* dispatch logic */ }}>
                                    <ShoppingCartOutlinedIcon style={{ fontSize: '18px' }}/>
                                </Button>
                            </div>
                        </div>
                    </div>
                  </div>
        )
    })}
</Slider>
              </div>  
    
        
   
      

      
    </>
  )
}

export default SlideProduct
