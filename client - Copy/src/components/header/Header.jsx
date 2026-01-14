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
import { Link } from 'react-router-dom';
import { useProductContext } from '../../context/ProductContext-copy';
import { CartContext } from '../../context/CartContext';
//import { useCartContext } from '../../context/CartContext';
import { MyContext } from '../../App';





const Header = () => {
  //const {products} = useProductContext()
  //const {product} = useCartContext()
  const {cart} = useContext(CartContext);
  const context = useContext(MyContext);

  const [isOpenDropDown, setisOpenDropDown] = useState(false);
  const headerRef = useRef();
  //const [showModal, setShowModal] = useState(false);
  //const closeModal =()=>{
    //setShowModal(false);
  //}

  // bootstrap modal start
  const [show, setShow] = useState(false);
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
              console.log(item.country);

            })
            
          }
        })

      }catch(error){
        console.log(error.message);
      }
  }
  useEffect(()=>{
    window.addEventListener("scroll", ()=>{
      let position = window.pageYOffset;
      //console.log(position);
      if(position>100){
        headerRef.current.classList.add("fixed");
      }
      else{
       headerRef.current.classList.remove("fixed"); 
      }
    })
  })
  

  return (
        <>
        <div className="headerWrapper" ref={headerRef} >
          <header >
            <div className="container-fluid">
              <div className="row">
                <div className="col-sm-2">
                 <Link to='/'> <img src={logo} alt=""  /></Link>
                </div>
                <div className="col-sm-4">
            <div className="headerSearch d-flex align-items-center">
              <Select data={categories} placeholder={'All Categories'} icon={false}/>
              
              
              <div className="search">
                <input type="text" placeholder='Search for Items...'/>
                <SearchOutlinedIcon className='searchIcon cursor'/>
              </div>

            </div>
          </div>

          <div className='col-sm-6 d-flex align-items-center'>
            <div className=' d-flex align-items-center'>
              <div className="countryWrapper">
                <Select data={countryList} placeholder={'Your Location'} icon={<LocationOnOutlinedIcon style={{opacity:'0.6',fontSize:'16px'}}/>}/>
              </div>
            
                 <ul className=' list list-inline mb-0 header-tab'>
                   
                    <li className='ml-auto list-inline-item'><span><DonutLargeOutlinedIcon />
                        <span className='badge bg-success rounded-circle'>3
                          </span>Compare</span>
                          </li>
                          

                          <li className='list-inline-item'><span><FavoriteBorderOutlinedIcon />
                        <span className='badge bg-success rounded-circle'>3
                          </span>WishList</span>
                          </li>
                            
                           <Link to='/cart' className='cart_link'>
                           <li className='list-inline-item' ><span ><ShoppingCartOutlinedIcon 
                            />
                        <span className='badge bg-success rounded-circle'>{cart.length}
                          </span>Cart</span>
                          </li>
                          </Link>
                          {
                            context.isLogin !== true ? 
                            <li className='list-inline-item signinTab'>
                           <Link to='/signin'><Button className='btn-header-signin'>Sign in</Button></Link>
                            </li> : 

                             <ClickAwayListener onClickAway={()=>setisOpenDropDown(false)}>
                           
                          <li className='list-inline-item signinTab' onClick={()=>setisOpenDropDown(!isOpenDropDown)}><span><PersonOutlineOutlinedIcon/>
                        Account</span>
                        
                        {
                          isOpenDropDown!==false &&
                          <ul className='dropDownMenu'>
                            <li>
                              <Button className='align-items-center'><PersonOutlineOutlinedIcon/>My Account</Button>
                              <Button><LocationOnOutlinedIcon/>Order Tracking</Button>
                              <Button><FavoriteBorderOutlinedIcon />My Wishlist</Button>
                              <Button><SettingsOutlinedIcon/>Setting</Button>
                              <Button><LogoutOutlinedIcon/>Sign Out</Button>
                            </li>

                          </ul>

                        }
                        
                          
                          </li>
                          </ClickAwayListener>
                            
                          }

                          
                           

                          

                  </ul>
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
