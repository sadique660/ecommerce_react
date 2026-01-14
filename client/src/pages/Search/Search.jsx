import React, { useContext, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import TapasOutlinedIcon from '@mui/icons-material/TapasOutlined';
import Sidebar from '../../components/sidebar/Sidebar';
import Product from '../../components/product/Product';
import Button from '@mui/material/Button';
import { useState } from 'react';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import FilterListOutlinedIcon from '@mui/icons-material/FilterListOutlined';
import { useProductContext } from '../../context/ProductContext-copy';
import { useParams } from 'react-router-dom';
import { fetchDataFromApi } from '../../utils/Api';
import Rating from '@mui/material/Rating';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { CartContext } from '../../context/CartContext';
import { MyContext } from '../../App';

const Search = () => {

  //const {myName} = useProductContext();
  const [isOpenDropDown, setisOpenDropDown] = useState(false);
  const [isOpenDropDown1, setisOpenDropDown1] = useState(false);
  const [productData, setProductData] = useState([]);
  const [catData, setCatData] = useState([]);
  const {dispatch} = useContext(CartContext); 
  const context = useContext(MyContext)
  

  useEffect(()=>{
    scrollTo(0,0);
    setProductData(context.searchData);
  },[context.searchData])

   const products = productData?.productList || productData || [];
  return (
    
    <section className='listingPage'>
        <div className="container-fluid">
            <div className="breadcrumb">
                <h2>{products?.[0]?.categoryName}</h2>
                <ul className='list list-inline mb-0'>
                  <li className='list-inline-item pr-10'>
                    <Link to="/"><HomeOutlinedIcon/>Home</Link>
                  </li>
                  <li className='list-inline-item'>
                    <Link to="/"><ShoppingBagOutlinedIcon/>Search</Link>
                  </li>
                  <li className='list-inline-item'>
                    <Link to="/"><TapasOutlinedIcon/>{productData?.categoryName} </Link>
                  </li>
                </ul>
            </div>
           


            <div className="listingData">
              <div className="row">
                <div className="col-md-2 sidebarWrapper">
                  <Sidebar />
                </div>

                <div className="col-md-10 rightContent homeProducts mt-0">
                  <div className="topStrip d-flex align-items-center">
                    <p className='mb-0'>We Found <span className='text-success'>{products?.length}</span> Items for You!</p>
                    <div className="ml-auto d-flex align-items-center">
                      <div className="tab_">
                        
                        <Button className="btn_ w-0" onClick={()=>setisOpenDropDown(!isOpenDropDown)}>
                          <GridViewOutlinedIcon/>Show: 50</Button>
                        {
                          isOpenDropDown!==false &&
                        <ul className='dropDownMenu'>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>50</Button></li>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>100</Button></li>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>150</Button></li>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>200</Button></li>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>All</Button></li>

                          </ul>
                        }
                      </div>
                      <div className="tab_ ml-2 position-relative">
                        <Button className="btn_ w-0" onClick={()=>setisOpenDropDown1(!isOpenDropDown1)}><FilterListOutlinedIcon/>
                        Sort By: Featured</Button>
                        {
                          isOpenDropDown1!==false &&
                        <ul className='dropDownMenu'>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Featured</Button></li>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Price: Low to High</Button></li>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Price: High to Low</Button></li>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Release Date</Button></li>
                            <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Average Rating</Button></li>

                          </ul>
                          }
                      </div>

                    </div>

                  </div>
                  <div className="productRow">
                    {/*<Product />*/}
                    
                     
                      {
                     products?.map((item, index)=>{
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
              <p className='tittle'><Link>{item.name.substr(0,28)+'...'} </Link> </p>

              <Rating name="half-rating-read" defaultValue={item.rating} precision={0.5} readOnly />
              <span className='brand d-block text-g'>By <Link>{item.brand}</Link></span>
              <div className='d-flex align-items-center'>
                  <div className="d-flex align-items-center">
                    <span className='price'>₹{item.discountPrice} </span> 
                    <span className='oldPrice'>₹{item.price}</span>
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


                     
                  </div>
                  
                </div>
              </div>

            </div>

        </div>

    </section>
  )
}

export default Search
