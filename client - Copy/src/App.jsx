import React, { createContext, useState } from 'react'
import './App.css'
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
import MyOrders from './components/myOrders/MyOrders';
import SignUp from './pages/SignUp/SignUp';

const MyContext = createContext();

const App = () => {
  const [isHeaderFooterShow, setIsHeaderFooterShow] = useState(true)
  const [isLogin, setisLogin] = useState(false)
  

  const values = {
    isHeaderFooterShow,
    setIsHeaderFooterShow,
    isLogin,
    setisLogin
  }
  return (
    <BrowserRouter>
    <MyContext.Provider value={values}>
      {
        isHeaderFooterShow === true && <Header />
      }
      
      <Routes>
        <Route exact={true} path="/" element={<Home/>}/>
        <Route exact={true} path="/listing" element={<Listing/>}/>
        <Route exact={true} path="/product/details/:id" element={<Details/>}/>
        <Route exact={true} path="/product" element={<Product/>}/>
        <Route exact={true} path="/slideproduct" element={<SlideProduct/>}/>
        <Route exact={true} path="/relatedproduct" element={<RelatedProduct/>}/>
        <Route exact={true} path="/singleproducts/:id" element={<SingleProducts/>}/>
        <Route exact={true} path="/cart" element={<Cart/>}/>
        <Route exact={true} path="/signin" element={<SignIn/>}/>
        <Route exact={true} path="/signup" element={<SignUp/>}/>
        <Route exact={true} path="/myorders" element={<MyOrders/>}/>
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
