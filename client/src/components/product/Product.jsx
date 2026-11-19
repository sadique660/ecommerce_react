import React, { useContext, useEffect, useState } from 'react'
import './Product.css'
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { AppProvider, useProductContext } from '../../context/ProductContext-copy';
import { CartContext } from '../../context/CartContext';
import { ContextProvider, useCartContext } from '../../context/CartContext';
import AddToCart from '../cart/AddToCart';
import { MyContext } from '../../App';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { fetchDataFromApi, postData } from '../../utils/Api';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { getDefaultVariant, getDisplayPrice } from '../../utils/productVariants';
import WishlistButton from './WishlistButton';



const Product = () => {


const [productData, setProductData] = useState([]);
const [catData, setCatData] = useState([]);
const [selectedCategory, setSelectedCategory] = useState(0);
const [loading, setLoading] = useState(false);
const [cartData, setCartData] = useState({})
const [formFields, setFormfields] = useState({

})



const context = useContext(MyContext);
const location = useLocation();
const navigate = useNavigate();

const [value, setValue] = useState(0);
const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const selectCategory = (cat) =>{
    setSelectedCategory(cat);
    //alert(cat);

  }




//const {dispatch} = useContext(CartContext);
const { dispatch } = useCartContext(CartContext);


//const {id} = product;
  //const {isLoading, products } = useProductContext();
 // console.log("Hello products ===...",products)
  //if(isLoading){
   // return<div><h1>........Loading</h1></div>;
 // }
    
    

  useEffect(()=>{
    setLoading(true);
    setCatData(catData);
    setProductData(productData);
    setLoading(false);

    },[])

  useEffect(() => {
    const categoryName = location.state?.categoryName;
    setSelectedCategory(categoryName || 0);
    if (categoryName) {
      const categoryIndex = context.catData?.categoryList?.findIndex((category) => category.name === categoryName) ?? -1;
      if (categoryIndex >= 0) setValue(categoryIndex + 1);
    } else {
      setValue(0);
    }
  }, [location.state?.categoryName]);

  useEffect(()=>{
    
    setLoading(true);
    fetchDataFromApi(`/api/products/?categoryName=${selectedCategory}`).then((res)=>{
      
      console.log("Selected Category ==", res);
      //console.log("Fashion == ", res)
      setProductData(res);
      setLoading(false);

    })

  },[selectedCategory])
  
  const showAlert = (data) =>{
    context.addCart(data);
    console.log("Hurrey--", data)

   
  }
  
  
    
//{data ? data.map(e => <li>{e.title}</li>) : <p>No data</p>}

  return (
    <>
    

      <section className='homeProducts'>
        <div className="container-fluid">
          {/* flex-column on mobile, flex-md-row on desktop */}
<div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between pb-3">
    
    {/* Title: mb-2 adds spacing only on mobile when stacked */}
    <h5 className='hd mb-2 mb-md-0 mt-0'>Popular Products</h5>

    {/* Tabs wrapper: w-100 on mobile, col-md-8 on large screen */}
    <div className='col-12 w-100 col-md-8 tabs'>
        <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile={true} // Crucial for mobile UX
            className='filterTab'
        >
            <Tab label='All' value={0} className='tabItem' onClick={() => selectCategory(0)} />
            {
                context.catData?.categoryList?.map((item, index) => (
                    <Tab 
                        key={index}
                        label={item.name} 
                        className='tabItem' 
                        onClick={() => selectCategory(item.name)} 
                    />
                ))
            }
        </Tabs>
    </div>
</div>



          
        
        
       

      
       {/* row-cols-2 forces 2 items on small screens. row-cols-lg-4/5 handles desktop. */}
{/* g-0 removes all spacing between the columns */}
<div className="productRow row row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-0">
  {loading && (<h3>Loading...</h3>)}
  
  {(selectedCategory?.length > 0 ? productData?.productList : context.productData?.productList)?.map((item, index) => {
    const defaultVariant = getDefaultVariant(item);
    const displayPrice = getDisplayPrice(item);
    const outOfStock = Number(defaultVariant?.countInStock ?? item.countInStock) <= 0;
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
                          disabled={outOfStock}
                          onClick={() => {
                            const variant = getDefaultVariant(item);
                            const productToAdd = variant ? { ...item, price: displayPrice.price, regularPrice: displayPrice.regularPrice, discountPrice: Number(variant.discountPrice) || 0, countInStock: variant.countInStock, variantId: variant._id || '', variantLabel: variant.label } : item;
                            dispatch({ type: "Add", product: productToAdd });
                            showAlert({data:productToAdd});
                          }}
                        >
                          {outOfStock ? "Unavailable" : "Add"}
                        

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
      </section>
      
    </>
  )
}

export default Product
