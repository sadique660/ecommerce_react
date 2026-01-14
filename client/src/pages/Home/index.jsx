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
  

  
  return (
    <>
      
      <HomeSlider />
      <Cat_Slider />
      <Banners/>
      <Product />
             
           

         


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
              <SlideProduct/>
                
               
                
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
