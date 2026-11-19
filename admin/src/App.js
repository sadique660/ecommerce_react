import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import './admin-theme.css';
import "bootstrap/dist/css/bootstrap.min.css";
import Dashboard from './pages/Home/Dashboard';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import React, { createContext, useEffect, useState } from 'react';
import Login from './pages/Login/Login';
import SignUp from './pages/SignUp/SignUp';
import ProductDetails from './pages/Product/ProductDetails'
import ProductUpload from './pages/Product/ProductUpload';
import CategoryUpload from './pages/Category/CategoryUpload';
import CategoryList from './pages/Category/CategoryList';
import CategoryEdit from './pages/Category/CategoryEdit';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import LoadingBar from "react-top-loading-bar";
import ProductLIst from './pages/Product/ProductLIst';
import ProductEdit from './pages/Product/ProductEdit';
import SubCategoryUpload from './pages/Category/SubCategoryUpload';
import SubCategoryList from './pages/Category/SubCategoryList';
import SubCategoryEdit from './pages/Category/SubCategoryEdit';
import Order from './pages/Orders/Orders';
import OrderDetails from './pages/Orders/OrderDetails';
import Invoice from './pages/Orders/Invoice';



const MyContext = createContext()

function App() {
  const [isToggleSidebar, setIsToggleSidebar] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [isRemoveSidebarAndHeader, setisRemoveSidebarAndHeader] = useState(false)
  const [themeMode, setThemeMode] = useState(true)
  const [progress, setProgress] = useState(0);
  const [user, setUser] = useState({
    name:'',
    email:'',
    userId:''

  });
  const [alertBox, setAlertBox] = useState({
    msg:"",
    color:"",
    open:false
  })


  useEffect(()=>{
    if(themeMode===true){
      document.body.classList.remove('dark')
      document.body.classList.add('light')
    localStorage.setItem('themeMode', 'light')
    }
    else{
      document.body.classList.remove('light')
      document.body.classList.add('dark')
    localStorage.setItem('themeMode', 'dark')

    }
     

  },[themeMode])
  
 useEffect(()=>{
  const token = localStorage.getItem("token");
  if(token!==null && token!==""){
    setIsLogin(true);
    const userData = JSON.parse(localStorage.getItem("user"));
    setUser(userData);

  }else{
    setIsLogin(false);

  }

 },[isLogin])

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setAlertBox({
      open:false,
      msg:''
    })
  };


  const values={
    isToggleSidebar, 
    setIsToggleSidebar,
    isLogin,
     setIsLogin,
     isRemoveSidebarAndHeader,
     setisRemoveSidebarAndHeader,
     themeMode,
     setThemeMode,
    alertBox,
    setAlertBox,
    setProgress,
    user,
    setUser
  }
  
  return (
   <BrowserRouter>
   <MyContext.Provider value={values}>
    <LoadingBar
        color="#f11946"
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
        className='topLoadingBar'
      />
    <Snackbar open={alertBox.open} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity={alertBox.color}
          variant="filled"
          sx={{ width: '100%' }}
        >
         {alertBox.msg}
        </Alert>
      </Snackbar>
    {
     isRemoveSidebarAndHeader !==true &&
      <Header/>
    }
   
   <div className='main d-flex'>
    {
      isRemoveSidebarAndHeader !==true &&
      <div className={`sidebarWrapper ${isToggleSidebar===true ? 'toggle' : ''}`}>
      <Sidebar />
  </div>
    }
    
    <div className={`content ${isRemoveSidebarAndHeader===true && 'fullLoginPage'} ${isToggleSidebar === true ? 'toggle' : ''}`}>
      <Routes>
    <Route path="/" exact={true} element={<Login/>} />  
    <Route path="/dashboard" exact={true} element={<Dashboard/>} />  
    <Route path="/login" exact={true} element={<Login/>} />
    <Route path="/signUp" exact={true} element={<SignUp/>} />  
    <Route path="/product/details/:id" exact={true} element={<ProductDetails/>} />
    <Route path="/product/upload" exact={true} element={<ProductUpload/>} />
    <Route path="/product/list" exact={true} element={<ProductLIst/>} /> 
    <Route path="/product/edit/:id" exact={true} element={<ProductEdit/>} />  
    <Route path="/category/add" exact={true} element={<CategoryUpload/>} />  
    <Route path="/category/list" exact={true} element={<CategoryList/>}/>  
    <Route path="/category/edit/:id" exact={true} element={<CategoryEdit/>}/>  
    <Route path="/subcategory/add" exact={true} element={<SubCategoryUpload/>} /> 
    <Route path="/subcategory/list" exact={true} element={<SubCategoryList/>} /> 
    <Route path="/subcategory/edit/:id" exact={true} element={<SubCategoryEdit/>}/>
    <Route path="/order" exact={true} element={<Order/>}/>
    <Route path="/order/orderdetails/:id" exact={true} element={<OrderDetails/>}/>
    <Route path="/order/invoice/:id" exact={true} element={<Invoice/>}/>
    
   </Routes>
    </div>
   </div>
   </MyContext.Provider>
   </BrowserRouter>
  )
}

export default App;
export {MyContext}
