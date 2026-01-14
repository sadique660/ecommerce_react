import React from 'react'
import { Link } from 'react-router-dom'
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



const Listing = () => {

  const {myName} = useProductContext();
  const [isOpenDropDown, setisOpenDropDown] = useState(false);
  const [isOpenDropDown1, setisOpenDropDown1] = useState(false);
  return (
    
    <section className='listingPage'>
        <div className="container-fluid">
            <div className="breadcrumb">
                <h2>Snack</h2>
                <ul className='list list-inline mb-0'>
                  <li className='list-inline-item pr-10'>
                    <Link to="/"><HomeOutlinedIcon/>Home</Link>
                  </li>
                  <li className='list-inline-item'>
                    <Link to="/"><ShoppingBagOutlinedIcon/>Shop</Link>
                  </li>
                  <li className='list-inline-item'>
                    <Link to="/"><TapasOutlinedIcon/>Snack {myName}</Link>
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
                    <p className='mb-0'>We Found <span className='text-success'>29</span> Items for You!</p>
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
                    <Product />
                  </div>
                  
                </div>
              </div>

            </div>

        </div>

    </section>
  )
}

export default Listing
