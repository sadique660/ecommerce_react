import React from 'react'
import HomeSlider from './Slider/HomeSlider';
import Cat_Slider from '../../components/cat_slider/Cat_Slider';
import Banners from '../../components/banners/Banners';
import './style.css'
import Product from '../../components/product/Product';
import Banner_Featured from '../../assets/images/banner_featured.jpg'
import Slider from "react-slick";
import Featured_product2 from '../../assets/images/products/P2.jpg'
import TopProducts from './TopProducts/TopProducts';
import Footer from '../../components/footer/Footer';
import axios from 'axios';
import { useEffect, useState } from 'react'
import SlideProduct from '../../components/product/SlideProduct';
import { fetchDataFromApi } from '../../utils/Api';

const Home = () => {
  const [catData, setCatData] = useState([]);
  const [featuredProduct, setFeaturedProduct] = useState([]);
  const [productData, setProductData] = useState([]);

  useEffect(()=>{
    fetchDataFromApi("/api/category/").then((res)=>{
      setCatData(res);
      })

      
      fetchDataFromApi(`/api/products/featured`).then((res)=>{
      setFeaturedProduct(res);
      
      })

      
      fetchDataFromApi(`/api/products/`).then((res)=>{
      setProductData(res);
      //console.log("Featured Product indexPage is ", res);
      })
      

  },[])

  
  return (
    <>
      
      <HomeSlider />
      {
       //sending category data to category sliding page through catData props
        catData?.length!==0 && <Cat_Slider catData={catData} />
      }
      
      <Banners/>

      <section className='homeProducts'>
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <h5 className='hd mb-0 mt-0'>Popular Products</h5>
            <ul className='list list-inline ml-auto filterTab'>
              
              <li className='list-inline-item'>
                <a className='cursor'>All</a>
                </li>

                <li className='list-inline-item'>
                  <a className='cursor'>Milk & Diaries</a>
                </li>

               <li className='list-inline-item'>
                <a className='cursor'>Cofee & Tea</a>
               </li>
                
                <li className='list-inline-item'>
                  <a className='cursor'>Pet Foods</a>
                </li>
                
                <li className='list-inline-item'>
                  <a className='cursor'>Meat</a>
                </li>
                <li className='list-inline-item'>
                  <a className='cursor'>Vegetables</a>
                </li>
                
              
            </ul>
          </div>



          <div className="productRow">
            
             {
              productData?.length !== 0 &&  <Product productData={productData}/>
             } 
           

          </div>
        </div>

      </section>


      <section className='homeProducts pt-0'>
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <h5 className='hd mb-0 mt-0 ml-0'> Featured Products</h5>
            <ul className='list list-inline ml-0 filterTab'>
              
              <li className='list-inline-item'>
                <a className='cursor'>Featured</a>
                </li>

                <li className='list-inline-item'>
                  <a className='cursor'>popular</a>
                </li>

               <li className='list-inline-item'>
                <a className='cursor'>New Added</a>
               </li>
              </ul>
              </div>
              <br/>
                  
                  
              <div className="row homeProdutRow2">
                <div className="col-md-2">
                    <img src={Banner_Featured} alt="" className='w-100 bannerFeatured'  />
                </div>
               {
                featuredProduct?.length!==0 && <SlideProduct featuredProduct={featuredProduct}/>
                  
                }
               
                
             </div>
        </div>

      </section>

      <section className='topProductsSection'>
        <div className="container-fluid">
          <div className="row">
            <div className="col">
              <TopProducts tittle="Top Selling"/>
            </div>
            <div className="col">
              <TopProducts tittle="Trending Products"/>
            </div>
            <div className="col">
              <TopProducts tittle="Recently Added"/>
            </div>
            <div className="col">
              <TopProducts tittle="Top Rated"/>
            </div>
          </div>
        </div>
      </section>

      

    </>
  )
}

export default Home
