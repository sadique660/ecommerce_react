import React, { useContext, useEffect, useState } from 'react'
import './SlideProduct.css'
import Product1 from '../../assets/images/products/P1.jpg'
import Product9 from '../../assets/images/products/P9.jpg'
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import {Link } from 'react-router-dom';
import axios from 'axios';
import Slider from "react-slick";
import './RelatedProduct.css'
import { LazyLoadImage } from 'react-lazy-load-image-component';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { fetchDataFromApi } from '../../utils/Api';
import { MyContext } from '../../App';
const LastViewdProducts = (props) => {
  //https://dummyjson.com/products

  //const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const context = useContext(MyContext);
  

   var settings = {
    
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: context.windowWidth <  720 ? 2.3 : 5,
        slidesToScroll: 5,
        Fade:true,
        arrows: context.windowWidth <  720 ? false : true,
        autoplay: context.windowWidth <  720 ? false : 3000,
        centerMode:false
        
      };

      useEffect(()=>{
        console.log("LAst View data =", props.data)
      },[])

//{data ? data.map(e => <li>{e.title}</li>) : <p>No data</p>}

  return (
    <>
      {loading && (<h2>Loading...</h2>)}

      
     
      <div className="col-md-12 f1 d-flex align-items-center" >
         
                
                        <Slider {...settings} className='p1 d-flex align-items-center'>
                            
                             {

                              props?.data?.productList?.length !==0 &&  props?.data?.productList?.map((item, index)=>{
                       // alert(item.name , item.images[0]);
                       return(
                       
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
                          

                        })
                      }
                             
                         
                        
                        </Slider>
              </div>  
    
        
   
      

      
    </>
  )
}

export default LastViewdProducts
