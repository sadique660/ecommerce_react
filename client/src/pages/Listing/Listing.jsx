import React, { useContext, useEffect } from 'react'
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
import { useNavigate, useParams } from 'react-router-dom';
import { fetchDataFromApi } from '../../utils/Api';
import Rating from '@mui/material/Rating';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { CartContext } from '../../context/CartContext';
import { MyContext } from '../../App';
import './Listing.css';
import '../../components/product/Product.css';
import WishlistButton from '../../components/product/WishlistButton';
import { getDefaultVariant, getDisplayPrice } from '../../utils/productVariants';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import CloseIcon from '@mui/icons-material/Close';







const Listing = () => {

  //const {myName} = useProductContext();
  const [isOpenDropDown, setisOpenDropDown] = useState(false);
  const [isOpenDropDown1, setisOpenDropDown1] = useState(false);
  const [productData, setProductData] = useState([]);
  const [catData, setCatData] = useState([]);
  const {id} = useParams();
  const [loading, setLoading] = useState(false);

  const {dispatch} = useContext(CartContext); 
  const context = useContext(MyContext)
const navigate = useNavigate();

const [isSidebarOpen, setIsSidebarOpen] = useState(false);
const {isDrawerOpen1, setIsDrawerOpen1 } = useContext(MyContext);

const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
};

  useEffect(()=>{
    fetchDataFromApi(`/api/products?subCategoryId=${id}`).then((res)=>{
      setProductData(res);
      console.log("Props ==", props.data)
    })

  },[id])

  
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
                    <Link to="/"><TapasOutlinedIcon/>Snack </Link>
                  </li>
                </ul>
            </div>
           


          <div className="listingData">
  <div className="row">
    {/* Mobile Only: Menu Icon and Items Count in Same Line */}
    <div className="col-12 d-lg-none d-flex align-items-center justify-content-between mb-0">
      <div className="d-flex align-items-center">
        <IconButton onClick={() => setIsDrawerOpen1(true)} className="mr-2 iconButton">
          <MenuIcon />
        </IconButton>
        <p className='mb-0'>
          We Found <span className='text-success'>{productData?.productList?.length}</span> Items for You!
        </p>
      </div>
    </div>

    {/* Sidebar - Hidden on mobile, shown via drawer */}
    <div className={`col-md-3 col-lg-2 sidebarWrapper d-none d-md-block ${isSidebarOpen ? 'open' : ''}`}>
      <Sidebar />
    </div>

    {/* Mobile Drawer for Sidebar */}
    <Drawer
      anchor="left"
      open={isDrawerOpen1}
      onClose={() => setIsDrawerOpen1(false)}
      
    >
       <IconButton onClick={() => setIsDrawerOpen1(false)} color="inherit">
                        <CloseIcon />
                 </IconButton>
     <Sidebar/>
    
    </Drawer>

    <div className="col-12 col-md-10 rightContent homeProducts mt-0">
      {/* Desktop Only: Full Top Strip with Count + Filters */}
      <div className="col-12 d-none d-md-flex topStrip align-items-center">
        <p className='mb-0'>
          We Found <span className='text-success'>{productData?.productList?.length}</span> Items for You!
        </p>
        <div className="ml-auto d-flex align-items-center">
          <div className="tab_">
            <Button className="btn_ w-0" onClick={()=>setisOpenDropDown(!isOpenDropDown)}>
              <GridViewOutlinedIcon/>Show: 50
            </Button>
            {isOpenDropDown && (
              <ul className='dropDownMenu'>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>50</Button></li>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>100</Button></li>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>150</Button></li>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>200</Button></li>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>All</Button></li>
              </ul>
            )}
          </div>
          
          <div className="tab_ ml-2 position-relative">
            <Button className="btn_ w-0" onClick={()=>setisOpenDropDown1(!isOpenDropDown1)}>
              <FilterListOutlinedIcon/>Sort By: Featured
            </Button>
            {isOpenDropDown1 && (
              <ul className='dropDownMenu'>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Featured</Button></li>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Price: Low to High</Button></li>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Price: High to Low</Button></li>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Release Date</Button></li>
                <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Average Rating</Button></li>
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Only: Filter Controls - Below the header */}
      <div className=" col-12 mt-0 d-flex d-md-none align-items-center mb-3 tabHead ">
        <div className="tab_ flex-fill mr-1">
          <Button 
            className="btn_ w-100 text-truncate px-2" 
            onClick={()=>setisOpenDropDown(!isOpenDropDown)}
            style={{ fontSize: '0.85rem' }}
          >
            <GridViewOutlinedIcon style={{ fontSize: '18px', marginRight: '4px' }}/>
            Show: 50
          </Button>
          {isOpenDropDown && (
            <ul className='dropDownMenu'>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>50</Button></li>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>100</Button></li>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>150</Button></li>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>200</Button></li>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown(false)}>All</Button></li>
            </ul>
          )}
        </div>
        
        <div className="tab_ flex-fill ml-1 position-relative">
          <Button 
            className="btn_ w-100 text-truncate px-2" 
            onClick={()=>setisOpenDropDown1(!isOpenDropDown1)}
            style={{ fontSize: '0.85rem' }}
          >
            <FilterListOutlinedIcon style={{ fontSize: '18px', marginRight: '4px' }}/>
            Sort: Featured
          </Button>
          {isOpenDropDown1 && (
            <ul className='dropDownMenu'>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Featured</Button></li>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Price: Low to High</Button></li>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Price: High to Low</Button></li>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Release Date</Button></li>
              <li><Button className='align-items-center' onClick={()=>setisOpenDropDown1(false)}>Average Rating</Button></li>
            </ul>
          )}
        </div>
      </div>

      {/* Products Grid */}
      
      <div className="productRow row row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-0">
  {loading && (<h3>Loading...</h3>)}
  
  {productData?.productList?.length!==0 && productData?.productList?.map((item, index)=>{
    const defaultVariant = getDefaultVariant(item);
    const displayPrice = getDisplayPrice(item);
    return (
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
                    <Button
                          className="addBtn"
                          onClick={() => {
                            const variant = getDefaultVariant(item);
                            const productToAdd = variant ? { ...item, price: displayPrice.price, regularPrice: displayPrice.regularPrice, discountPrice: Number(variant.discountPrice) || 0, countInStock: variant.countInStock, variantId: variant._id || '', variantLabel: variant.label } : item;
                            dispatch({ type: "Add", product: productToAdd });
                            context.addCart({ data: productToAdd });
                          }}
                        >
                          Add
                        

                        <ShoppingCartOutlinedIcon style={{ fontSize: '18px' }}/>
                    </Button>
                </div>
            </div>
        </div>
      </div>
    );
  })}
</div>
    </div>
  </div>
</div>

        </div>

    </section>
  )
}

export default Listing
