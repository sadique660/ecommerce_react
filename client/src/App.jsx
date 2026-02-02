import React, { createContext, useContext, useEffect, useState } from 'react'
import './App.css'
import './responsive.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import Header from './components/header/Header'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './pages/Home/index';
import About from './pages/About/index';
import Listing from './pages/Listing/Listing';
import Footer from './components/footer/Footer';
import Details from './pages/Details/Details'
import Product from './components/product/Product'
import SlideProduct from './components/product/SlideProduct';
import RelatedProduct from './components/product/RealtedProduct';
import SingleProducts from './components/product/SingleProducts';
import Cart from './components/cart/Cart';
import SignIn from './pages/SignIn/SignIn';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import MyOrders from './components/myOrders/MyOrders';
import SignUp from './pages/SignUp/SignUp';
import { fetchDataFromApi, postData } from './utils/Api';
import LastViewdProducts from './components/product/LastViewdProducts';
import { CartContext } from './context/CartContext'; 
import Checkout from './pages/Checkout/Checkout';
import axios from 'axios';
import Orders from './pages/Orders/Orders';
import Search from './pages/Search/Search';
import MyAccount from './pages/MyAccount/MyAccount';
import OrderSuccess from './pages/OrderSuccess/OrderSuccess';




const MyContext = createContext();

const App = () => {
  const [isHeaderFooterShow, setIsHeaderFooterShow] = useState(true)
  const [isLogin, setisLogin] = useState(false)
  const [catData, setCatData] = useState([]);
  const [searchCatData, setSearchCatData] = useState([]);
  const [subcatData, setSubCatData] = useState([]);
  const [featuredProduct, setFeaturedProduct] = useState([]);
  const [productData, setProductData] = useState([]);
  const [countryLIst, setCountryLIst] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [searchData, setSearchData] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDrawerOpen1, setIsDrawerOpen1] = useState(false);
  const [cartData, setCartData] = useState({
            // productTitle:'',
            // image:'',
            // rating:'',
            // price:'',
            // quantity:0,
            // subTotal:0,
            // productId:'',
            // userId:''
  });
  const [alertBox, setAlertBox] = useState({
    msg:"",
    color:"",
    open:false
  });
   const [user, setUser] = useState({
    name:'',
    email:'',
    userId:''

  });
  
  
  const {myCart} = useContext(CartContext);
  
    useEffect(()=>{
      fetchDataFromApi("/api/category/").then((res)=>{
        setCatData(res);
        console.log("Category  Data  is ", res);
        })
 
        fetchDataFromApi(`/api/products/featured`).then((res)=>{
        setFeaturedProduct(res);
        })
  
        
        fetchDataFromApi(`/api/products/`).then((res)=>{
        setProductData(res);
        //console.log("Featured Product indexPage is ", res);
        })

        fetchDataFromApi(`/api/subcategory/`).then((res)=>{
        setSubCatData(res);
        //console.log("SubCategory  Product  is ", res);
        })

        
        getCountry('https://countriesnow.space/api/v0.1/countries/');
        //const res = await fetchDataFromApi(`/api/cart?userId=${user.userId}`); 
        
         
        
    },[])

     useEffect(() => {
      const storedUser = localStorage.getItem("user");
      if (!storedUser) return; // Exit early if no user exists
    
      const user = JSON.parse(storedUser);
    
      const loadCart = async () => {
        try {
          // Use a template literal and ensure userId exists
          if (user?.userId) {
            fetchDataFromApi(`/api/cart?userId=${user.userId}`).then((res)=>{
             setCartItems(res); 
             
            });
            
          }
        } catch (err) {
          console.error("Error fetching cart:", err);
        }
      };
    
      loadCart();
    }, []);

     useEffect(()=>{
          const token = localStorage.getItem("token");
          if(token!==null && token!==""){
            setisLogin(true);
            const userData = JSON.parse(localStorage.getItem("user"));
            setUser(userData);

            }else{
              setisLogin(false);

            }

        },[isLogin]);

        useEffect(()=>{
          const handleResize = () =>{
            setWindowWidth(window.innerWidth);
          };
          window.addEventListener("resize", handleResize );
          return () =>{
            window.removeEventListener("resize", handleResize);
          };
        },[])

        

    const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setAlertBox({
      open:false,
      msg:''
    })
  };

  const addCart=(data)=>{
    console.log("App me Id", data);
    const user = JSON.parse(localStorage.getItem("user"))
            
            setCartData({
            productTitle:data.data?.name,
            image:data.data?.images?.[0],
            rating:data.data?.rating,
            price:data.data?.discountPrice,
            quantity:1,
            subTotal:data.data?.discountPrice,
            productId:data.data?.id,
            userId:user?.userId,
            vendorId:data.data?.vendorId

            })
           
  }

  useEffect(()=>{
    //console.log("Tana tan",cartData);
    postData(`/api/cart/add/`, cartData).then((res)=>{
      if(res.status!==false){
          setAlertBox({
          open: true,
          color: "success",
          msg: "Product Added to the Cart !"
        });
      }
      if(res.status===false){
        setAlertBox({
          open: true,
          color: "success",
          msg: "Product Already added to the cart !"
        })
    }
    })
  },[cartData])

  

  
  
  const getCountry = async (url) => {
  try {
    const res = await axios.get(url);

    if (res) {
      const data = res.data.data;
      setCountryLIst(data);
      console.log("Response Data:", countryLIst);
    }

  } catch (error) {
    console.log(error.message);
  }
};

  const values = {
    isHeaderFooterShow,
    setIsHeaderFooterShow,
    isLogin,
    setisLogin,
    catData,
    setCatData,
    featuredProduct,
    setFeaturedProduct,
    productData,
    setProductData,
    subcatData,
    setSubCatData,
    alertBox,
    setAlertBox,
    user,
    setUser,
    countryLIst,
    addCart,
    cartData,
    setCartData,
    cartItems, 
    setCartItems,
    searchData,
    setSearchData,
    searchCatData,
    setSearchCatData,
    windowWidth,
    isDrawerOpen,
    setIsDrawerOpen,
    isDrawerOpen1,
    setIsDrawerOpen1,

  }
  return (
    <BrowserRouter>
    <MyContext.Provider value={values}>
       <Snackbar open={alertBox.open} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity={alertBox.color}
          variant="filled"
          sx={{ width: '20%' }}
        >
         {alertBox.msg}
        </Alert>
      </Snackbar>
      {
        isHeaderFooterShow === true && <Header />
      }
      
      <Routes>
        <Route exact={true} path="/" element={<Home/>}/>
        <Route exact={true} path="/subcatData/:id" element={<Listing/>}/>
        <Route exact={true} path="/product/details/:id" element={<Details/>}/>
        <Route exact={true} path="/product" element={<Product/>}/>
        <Route exact={true} path="/slideproduct" element={<SlideProduct/>}/>
        <Route exact={true} path="/relatedproduct" element={<RelatedProduct/>}/>
        <Route exact={true} path="/lastviewd" element={<LastViewdProducts/>}/>
        <Route exact={true} path="/singleproducts/:id" element={<SingleProducts/>}/>
        <Route exact={true} path="/cart" element={<Cart/>}/>
        <Route exact={true} path="/signin" element={<SignIn/>}/>
        <Route exact={true} path="/signup" element={<SignUp/>}/>
        <Route exact={true} path="/myorders" element={<MyOrders/>}/>
        <Route exact={true} path="/checkout" element={<Checkout/>}/>
        <Route exact={true} path="/orders" element={<Orders/>}/>
        <Route exact={true} path="/search" element={<Search/>}/>
        <Route exact={true} path="/myaccount" element={<MyAccount/>}/>
        <Route exact={true} path="/ordersuccess" element={<OrderSuccess/>}/>
      </Routes>
      {
        isHeaderFooterShow === true && <Footer/>
      }
      
      </MyContext.Provider>
    </BrowserRouter>
      
    
  )
}

export default App
export {MyContext}
