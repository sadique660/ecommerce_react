import React, { useEffect, useState, useRef, useContext } from 'react'
import '../header/Header.css'
import logo from '../../assets/images/logo.jpg'
import heart from '../../assets/images/heart-icon.png'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import Select from '../selectDropDown/Select';
import axios from 'axios';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import DonutLargeOutlinedIcon from '@mui/icons-material/DonutLargeOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import Button from '@mui/material/Button';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Nav from './nav/nav';
import Cart from '../cart/Cart';
import { Link, useNavigate } from 'react-router-dom';
import { useProductContext } from '../../context/ProductContext-copy';
import { CartContext } from '../../context/CartContext';
//import { useCartContext } from '../../context/CartContext';
import { MyContext } from '../../App';
import { useCartContext } from "../../context/CartContext";
import { fetchDataFromApi } from '../../utils/Api';
import CircularProgress from '@mui/material/CircularProgress';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';



const Header = () => {
  //const {products} = useProductContext()
  //const {product} = useCartContext()
  //const {myCart} = useContext(CartContext);
  const { myCart } = useCartContext(CartContext);
  
  
  const context = useContext(MyContext);
  const history = useNavigate();

  const [isOpenDropDown, setisOpenDropDown] = useState(false);
  const headerRef = useRef(null);
  //const [showModal, setShowModal] = useState(false);
  //const closeModal =()=>{
    //setShowModal(false);
  //}

  // bootstrap modal start
  const [show, setShow] = useState(false);
  const [searchFields, setSearchFields] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const handleShow =()=> setShow(true)
  const closeModal =()=>{
    setShow(false);
  }

  

  const [categories, setCategories] = useState([
    'Milk & Diaries',
    'Clothing & Beauty',
    'Fresh SeaFood',
    'Pet Foods & Toys',
    'Fast Food',
    'Baking Material',
    'Vegetables',
    'Fresh Fruits',
    'Bread & Juice'
  ]);

  const { setIsDrawerOpen } = useContext(MyContext);
  const countryList = [];

  useEffect(()=>{
    getCountry('https://countriesnow.space/api/v0.1/countries/');
  },[])

  const getCountry=async(url)=>{

      try{
        await axios.get(url).then((res)=>{
          if(res!=null){
            //console.log(res.data.data);
            res.data.data.map((item, index)=>{
              
              countryList.push(item.country);
              //console.log(item.country);

            })
            
          }
        })

      }catch(error){
        console.log(error.message);
      }
  }
  

useEffect(() => {
  const handleScroll = () => {
    if (!headerRef.current) return;

    if (window.pageYOffset > 100) {
      headerRef.current.classList.add("fixed");
    } else {
      headerRef.current.classList.remove("fixed");
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);


  const logout = () =>{
    localStorage.clear();
      context.setAlertBox({
        open: true,
        color: "success",
        msg: "Logout Successfully !"
        });
    setTimeout(()=>{
       history('/signin');
    },2000);
   
  }

  const onChangeValue=(e)=>{
    setSearchFields(e.target.value);
  }

  const searchProducts=()=>{
    setIsLoading(true);
    fetchDataFromApi(`/api/search?q=${searchFields}`).then((res)=>{
     context.setSearchData(res);
     setIsLoading(false);
     history('/search');

    })
  }

  

const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
        searchProducts();
    }
};
  

  return (
        <>
       <div className="headerWrapper" ref={headerRef}>
  <header className="py-4 border-bottom">
    <div className="container-fluid">
      <div className="row align-items-center">
        {/* toggle bar appears here when screen is small*/}
        <div className="col-2 d-lg-none text-end">
                <IconButton onClick={() => setIsDrawerOpen(true)}>
                    <MenuIcon />
                </IconButton>
            </div>
        {/* 1. LOGO: Takes 6 columns on mobile, 2 on desktop */}
        <div className="col-4 col-md-2 d-flex align-items-center">
          <Link to="/">
            <img src={logo} alt="logo" className="img-fluid header-logo" style={{ maxHeight: '45px' }} />
          </Link>
        </div>

        {/* 2. ACTIONS: Takes 6 columns on mobile, 6 on desktop. 
            On mobile, this stays on the same line as the logo. */}
        <div className="col-4 col-md-5 order-md-3">
          <div className="d-flex align-items-center ">
           <div className="countryWrapper d-none d-md-block">
                <Select data={countryList} placeholder={'Your Location'} icon={<LocationOnOutlinedIcon style={{opacity:'0.6',fontSize:'18px'}}/>}/>
              </div>
          
  <ul className="list list-inline mb-0 header-tab d-flex  gap-0">
  
  {/* WISHLIST: Visible on all screens, but text hidden on mobile */}
  <li className='list-inline-item wishlist'>
    <Link to='/wishlist' className='cart_link'>
      <span className="d-flex align-items-center">
        <div className="icon-container">
          <FavoriteBorderOutlinedIcon />
          <span className='badge bg-success rounded-circle p-1'>3</span>
        </div>
        {/* Hide text on screens smaller than 992px */}
        {context.windowWidth > 992 && <span className="ms-2">Wishlist</span>}
      </span>
    </Link>
  </li>

  {/* CART: Always visible */}
  <li className='list-inline-item cart'>
  <Link to='/cart' className='cart_link'>
    {/* flex-column stacks them; flex-lg-row puts them side-by-side on desktop */}
    <span className="d-flex flex-column flex-lg-row align-items-center justify-content-center">
      
      <div className="icon-container">
        <ShoppingCartOutlinedIcon />
        <span className='badge bg-success rounded-circle p-1'>
          {myCart?.length}
        </span>
      </div>

      {/* ms-lg-2: margin-left on desktop | mt-1: margin-top on mobile */}
      <span className="ms-lg-2 mt-1 mt-lg-0 label-text">Cart</span>
      
    </span>
  </Link>
</li>

  {/* USER / SIGN IN */}
  <li className="list-inline-item">
    {context.isLogin !== true ? (
      <Link to='/signin'>
        <Button className='btn-header-signin'>
           <PersonOutlineOutlinedIcon className="d-md-none" /> {/* Icon only for mobile */}
           <span className="d-none d-md-inline">Sign in</span> {/* Text for desktop */}
        </Button>
      </Link>
    ) : (
      <ClickAwayListener onClickAway={() => setisOpenDropDown(false)}>
        <div className="signinTab d-flex align-items-center" onClick={() => setisOpenDropDown(!isOpenDropDown)}>
          <PersonOutlineOutlinedIcon />
          {context.windowWidth > 992 && <b className='customerName ms-1'>{context.user.name.substr(0,6)}</b>}
          
          {isOpenDropDown && (
             <ul className='dropDownMenu ml-auto'>
                            <li>
                              <Link to='/myaccount'><Button className='align-items-center'><PersonOutlineOutlinedIcon/>My Account</Button></Link>
                              <Link to='/orders'><Button><LocationOnOutlinedIcon/>My Order</Button></Link>
                              <Button><FavoriteBorderOutlinedIcon />My Wishlist</Button>
                              <Button><SettingsOutlinedIcon/>Setting</Button>
                              <Button onClick={logout}><LogoutOutlinedIcon/>Sign Out</Button>
                            </li>

                          </ul>

          )}
        </div>
      </ClickAwayListener>
    )}
  </li>
</ul>
          </div>
        </div>

        {/* 3. SEARCH: Takes 12 columns on mobile (new line), 4 columns on desktop.
            We use 'order-last' on mobile and 'order-md-2' for desktop. */}
        <div className="col-12 col-md-5 mt-3 mt-md-0 order-last order-md-2">
           <div className="headerSearch d-flex align-items-center ">
            
              <Select className='d-none d-md-block' data={categories} placeholder={'All Categories'} icon={false}/>
            
              <div className="w-full search">
                <input type="text" placeholder='Search for Items...' onChange={onChangeValue} onKeyDown={handleKeyDown}/>
                
               
                {isLoading ? (
                <CircularProgress size={20} />
            ) : (
                <SearchOutlinedIcon className='cursor text-success' onClick={searchProducts}/>
            )}
                
              </div>

            </div>
        </div>

      </div>
    </div>
  </header>
  <Nav/>
</div>
    
   
    </>
    
  )
}

export default Header

