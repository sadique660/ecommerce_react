import React, { useContext, useEffect, useState } from 'react'
import './Product.css'
import Product1 from '../../assets/images/products/P1.jpg'
import Product9 from '../../assets/images/products/P9.jpg'
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import {Link } from 'react-router-dom';
import axios from 'axios';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { AppProvider, useProductContext } from '../../context/ProductContext-copy';
import { CartContext } from '../../context/CartContext';
//import { ContextProvider, useCartContext } from '../../context/CartContext';
//import AddToCart from '../cart/AddToCart';



const Product = (props) => {

const [productData, setProductData] = useState([]);


/*
const {dispatch} = useContext(CartContext); 
const {id} = product;
  const {isLoading, products } = useProductContext();
  console.log("Hello products ===...",products)
  if(isLoading){
    return<div><h1>........Loading</h1></div>;
  }
    */
    

  useEffect(()=>{
    setProductData(props.productData);
   
  },[])
  
  
  


//{data ? data.map(e => <li>{e.title}</li>) : <p>No data</p>}

  return (
    <>
      
      
      {
        productData?.productList?.length !== 0 && productData?.productList?.map((item, index)=>{
          
          return(
            <div className='item'>
            <div className='productThumb'>
              <div className="imgWrapper">
                  <Link to={`/product/details/${item.id}`} singleData={item}>
                  <img src={item.images[0]} alt="" className='w-100' />
                  </Link>
              </div>
            <div className="info">
              <span className='d-block catName'>{item.category.name}</span>
              <p className='tittle'><Link>{item.name.substr(0,28)+'...'} </Link> </p>

              <Rating name="half-rating-read" defaultValue={item.rating} precision={0.5} readOnly />
              <span className='brand d-block text-g'>By <Link>{item.brand}</Link></span>
              <div className='d-flex align-items-center'>
                  <div className="d-flex align-items-center">
                    <span className='price'>₹{item.price} </span> 
                    <span className='oldPrice'>₹{item.discountPrice}</span>
                  </div>
            

                </div>
                <Button className='ml-auto'  onClick={()=>dispatch({type:"Add", product:item})}>
                <ShoppingCartOutlinedIcon/>Add</Button>
              </div>
            </div> 
           </div>

          )
        })
      
      }
      
    </>
  )
}

export default Product
