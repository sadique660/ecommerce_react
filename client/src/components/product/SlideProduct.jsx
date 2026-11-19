import React, { useContext, useEffect, useState } from 'react'
import './SlideProduct.css'
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import {Link } from 'react-router-dom';
import axios from 'axios';
import Slider from "react-slick";
import { LazyLoadImage } from 'react-lazy-load-image-component';


import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { MyContext } from '../../App';
import WishlistButton from './WishlistButton';
import { getDefaultVariant, getDisplayPrice } from '../../utils/productVariants';
const SlideProduct = (props) => {
  //https://dummyjson.com/products

  const context = useContext(MyContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [featuredProduct, setFeaturedProduct] = useState([]);

  const allProducts = context.productData?.productList || [];
  const products = props.selectedTab === 1
    ? [...allProducts].sort((left, right) => (Number(right.rating) || 0) - (Number(left.rating) || 0))
    : props.selectedTab === 2
      ? [...allProducts].sort((left, right) => new Date(right.dateCreated || 0) - new Date(left.dateCreated || 0))
      : context.featuredProduct || [];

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
         
                  
                        <Slider key={props.selectedTab} {...settings} className='featuredSlider p-0'>
    {products.length !== 0 && products.map((item, index) => {
        const defaultVariant = getDefaultVariant(item);
        const displayPrice = getDisplayPrice(item);
        return (
            /* Using p-0 and a border-end to create a clean grid look with no gaps */
            <div className="col border" key={index}>
                    <div className='productThumb' style={{ border: 'none' }}> {/* Remove individual thumb border to prevent double borders */}
                        <div className="imgWrapper">
                            <WishlistButton product={item} />
                            <Link to={`/product/details/${item.id}`}>
                                <LazyLoadImage className='w-100' src={item.images[0]} effect="blur" />
                            </Link>
                        </div>
                        
                        <div className="info p-2">
                            <span className='d-block catName'>{item.category.name}</span>
                            <p className='tittle'>
                                <Link>{item?.name?.length > 20 ? item?.name?.slice(0, 20) + "..." : item?.name}</Link>
                            </p>
                            {defaultVariant?.label && <small className="d-block text-muted mb-1">{defaultVariant.label}</small>}
                            <Rating name="half-rating-read" defaultValue={item.rating} precision={0.5} readOnly size="small" />
                            
                            <div className='d-flex align-items-center justify-content-between mt-2'>
                                <div className="priceWrapper">
                                    <span className='price'>₹{displayPrice.price}</span>
                                    {displayPrice.regularPrice > displayPrice.price && <span className='oldPrice d-none d-sm-inline ms-1'>₹{displayPrice.regularPrice}</span>}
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
