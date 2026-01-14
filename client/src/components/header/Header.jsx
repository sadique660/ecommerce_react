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
  

  return (
        <>
        <div className="headerWrapper" ref={headerRef} >
          <header >
            <div className="container-fluid">
              <div className="row align-items-center">
                <div className="col-4 col-md-2 d-flex align-items-center lg:w-full ml-0 mr-0">
                  <Link to="/">
                    <img src={logo} alt="logo" className="img-fluid header-logo" />
                  </Link>
                </div>
                <div className=" col-sm-4 col-md-4 mt-2 mt-md-0 ">
            <div className="headerSearch d-flex align-items-center ">
              <Select data={categories} placeholder={'All Categories'} icon={false}/>
              
              
              <div className="w-full search">
                <input type="text" placeholder='Search for Items...' onChange={onChangeValue}/>
                {
                  isLoading===true ? <CircularProgress/> : 
                  <SearchOutlinedIcon className='searchIcon cursor' onClick={searchProducts}/>
                }
               
                
                
              </div>

            </div>
          </div>

          <div className='col-6 col-md-6 order-2 order-md-3'>
            <div className=' d-flex align-items-center'>
              <div className="countryWrapper d-none d-md-block">
                <Select data={countryList} placeholder={'Your Location'} icon={<LocationOnOutlinedIcon style={{opacity:'0.6',fontSize:'16px'}}/>}/>
              </div>
            
                 <ul className=' list list-inline mb-0 header-tab'>
                 {
                    context.windowWidth > 992 && 
                    <>
                    <li className='ml-auto list-inline-item'><span><DonutLargeOutlinedIcon />
                        <span className='badge bg-success rounded-circle'>3
                        </span>Compare</span>
                      </li> 

                      <li className='list-inline-item'><span><FavoriteBorderOutlinedIcon />
                        <span className='badge bg-success rounded-circle'>3
                          </span>WishList</span>
                          </li>
                      </>
                }
                   
                          
                 
                          
                      
                           <Link to='/cart' className='cart_link'>
                           <li className=' list-inline-item' ><span ><ShoppingCartOutlinedIcon 
                            />
                        <span className='badge bg-success rounded-circle'>{myCart?.length}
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
                          {
                            context.windowWidth > 992 && 
                            <b className='customerName'> {context.user.name.substr(0,7)}</b>
                           }
                       </span>
                        
                        {
                          isOpenDropDown!==false &&
                          <ul className='dropDownMenu'>
                            <li>
                              <Link to='/myaccount'><Button className='align-items-center'><PersonOutlineOutlinedIcon/>My Account</Button></Link>
                              <Link to='/orders'><Button><LocationOnOutlinedIcon/>My Order</Button></Link>
                              <Button><FavoriteBorderOutlinedIcon />My Wishlist</Button>
                              <Button><SettingsOutlinedIcon/>Setting</Button>
                              <Button onClick={logout}><LogoutOutlinedIcon/>Sign Out</Button>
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
