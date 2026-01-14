import React, { useContext, useEffect, useState } from 'react'
import './Product.css'
import Product1 from '../../assets/images/products/P1.jpg'
import Product9 from '../../assets/images/products/P9.jpg'
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import {Link, useParams } from 'react-router-dom';
import axios from 'axios';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { AppProvider, useProductContext } from '../../context/ProductContext-copy';
import { CartContext } from '../../context/CartContext';
import { ContextProvider, useCartContext } from '../../context/CartContext';
import AddToCart from '../cart/AddToCart';
import { MyContext } from '../../App';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { fetchDataFromApi, postData } from '../../utils/Api';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';



const Product = () => {


const [productData, setProductData] = useState([]);
const [catData, setCatData] = useState([]);
const [selectedCategory, setSelectedCategory] = useState(0);
const [loading, setLoading] = useState(false);
const [cartData, setCartData] = useState({})
const [formFields, setFormfields] = useState({

})



const context = useContext(MyContext);
const {id} = useParams;

const [value, setValue] = useState(0);
const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const selectCategory = (cat) =>{
    setSelectedCategory(cat);
    //alert(cat);

  }




//const {dispatch} = useContext(CartContext);
const { dispatch } = useCartContext(CartContext);


//const {id} = product;
  //const {isLoading, products } = useProductContext();
 // console.log("Hello products ===...",products)
  //if(isLoading){
   // return<div><h1>........Loading</h1></div>;
 // }
    
    

  useEffect(()=>{
    setLoading(true);
    setCatData(catData);
    setProductData(productData);
    setSelectedCategory(context.catData?.categoryList?.name);
    setLoading(false);

    },[])

  useEffect(()=>{
    
    setLoading(true);
    fetchDataFromApi(`/api/products/?categoryName=${selectedCategory}`).then((res)=>{
      
      console.log("Selected Category ==", res);
      //console.log("Fashion == ", res)
      setProductData(res);
      setLoading(false);

    })

  },[selectedCategory])
  
  const showAlert = (data) =>{
    context.addCart(data);
    console.log("Hurrey--", data)

   
  }
  
  
    
//{data ? data.map(e => <li>{e.title}</li>) : <p>No data</p>}

  return (
    <>
    

      <section className='homeProducts'>
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <h5 className='hd mb-0 mt-0'>Popular Products</h5>
            <div className='ml-auto col-md-8 tabs'>
               <Tabs
                  value={value}
                  onChange={handleChange}
                  variant="scrollable"
                  scrollButtons="auto"
                  className='filterTab'
                  
                >
                   <Tab label='All' value={0} className='tabItem' onClick={()=>selectCategory(0)} />
                  {
                  context.catData?.categoryList?.map((item, index)=>{
                    return(
                       
                       <Tab label={item.name} className='tabItem' onClick={()=>selectCategory(item.name)} />
                    )
                  })
                  }

                </Tabs>
            </div>
          </div>



          
        
        
       

      
       <div className="productRow">
        {loading && (<h3>Loading...</h3>)}
      {
        
      selectedCategory?.length > 0 ? productData?.productList?.map((item, index)=>{
        return(
          <div className='item'>
            <div className='productThumb'>
              <div className="imgWrapper">
                  <Link to={`/product/details/${item.id}`} singleData={item}>
                  
                  <LazyLoadImage
                      className='w-100'
                      alt="images"
                      src={item.images[0]} // use normal <img> attributes as props
                      effect="blur"
                       />
                  </Link>
              </div>
            <div className="info">
              <span className='d-block catName'>{item.category.name}</span>
              <p className='tittle'><Link>{item?.name?.length > 20 ? item?.name?.slice(0, 20) + "..." : item?.name} </Link> </p>

              <Rating name="half-rating-read" defaultValue={item.rating} precision={0.5} readOnly />
              <span className='brand d-block text-g'>By <Link>{item.brand}</Link></span>
              <div className='d-flex align-items-center'>
                  <div className="d-flex align-items-center">
                    <span className='price'>₹{item.discountPrice} </span> 
                    <span className='oldPrice'>₹{item.price}</span>
                  </div>
            

                </div>
                <Button className='ml-auto'  onClick={()=>
                  {
                    dispatch({type:"Add", product:item});
                    showAlert({data:item});
                  }
                  }>
                <ShoppingCartOutlinedIcon/>Add</Button>
              </div>
            </div> 
           </div>
        )
       }
      ): context.productData?.productList?.map((item, index)=>{
        return(
          <div className='item' key={index}>
            <div className='productThumb'>
              <div className="imgWrapper">
                  <Link to={`/product/details/${item.id}`} singleData={item}>
                 
                  <LazyLoadImage
                      className='w-100'
                      alt="images"
                      src={item.images[0]} // use normal <img> attributes as props
                      effect="blur"
                       />
                  </Link>
              </div>
            <div className="info">
              <span className='d-block catName'>{item.category.name}</span>
              <p className='tittle'><Link>{item?.name?.length > 20 ? item?.name?.slice(0, 20) + "..." : item?.name} </Link> </p>

              <Rating name="half-rating-read" defaultValue={item.rating} precision={0.5} readOnly />
              <span className='brand d-block text-g'>By <Link>{item.brand}</Link></span>
              <div className='d-flex align-items-center'>
                  <div className="d-flex align-items-center">
                    <span className='price'>₹{item.discountPrice} </span> 
                    <span className='oldPrice'>₹{item.price}</span>
                  </div>
            

                </div>
                <Button className='ml-auto'  onClick={()=>
                  {
                    dispatch({type:"Add", product:item});
                    showAlert({data:item});
                  }
                  
                  }>
                 
                <ShoppingCartOutlinedIcon/>Add</Button>
              </div>
            </div> 
           </div>
        )

       })
      }
      

      


     
          
      
      </div>
      </div>
      </section>
      
    </>
  )
}

export default Product
