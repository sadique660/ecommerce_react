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
            <h5 className='hd mb-1 mt-0 ml-0'> Featured Products</h5>
            <ul className='list list-inline ml-0 filterTab d-none d-md-block'>
              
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
                  
                  
              <div className="row homeProdutRow2 ">
                <div className="col-md-2 d-none d-md-block">
                    <img src={Banner_Featured} alt="" className='w-100 bannerFeatured'  />
                </div>
              <SlideProduct/>
                
               
                
             </div>
        </div>

      </section>

      {/* pb-0 removes bottom padding on small screens, pb-md-4 restores it for desktop */}
<section className='topProductsSection pt-3 pb-0 pb-md-4'>
    <div className="container-fluid">
        {/* g-3 adds spacing between the columns; use g-0 if you want no gap at all */}
        <div className="row g-3">
            
            {/* col-6 = 2 columns per row on mobile */}
            {/* col-lg-3 = 4 columns per row on desktop */}
            <div className="col-6 col-lg-3">
                <TopProducts tittle="Top Selling"/>
            </div>

            <div className="col-6 col-lg-3">
                <TopProducts tittle="Trending Products"/>
            </div>

            <div className="col-6 col-lg-3">
                <TopProducts tittle="Recently Added"/>
            </div>

            <div className="col-6 col-lg-3">
                <TopProducts tittle="Top Rated"/>
            </div>

        </div>
    </div>
</section>

      

    </>
  )
}

export default Home
