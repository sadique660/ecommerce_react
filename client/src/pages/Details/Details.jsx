import React, { useState, useEffect, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Rating from '@mui/material/Rating';
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css';
import Product10 from '../../assets/images/products/p10.png'
import Slider from "react-slick";
import P_small1 from '../../assets/images/products/P_small1.jpg'
import P_small2 from '../../assets/images/products/P_small2.jpg'
import P_small3 from '../../assets/images/products/P_small3.jpg'
import P_small4 from '../../assets/images/products/P_small4.jpg'
import P_small5 from '../../assets/images/products/P_small5.jpg'
import P_small6 from '../../assets/images/products/P_small6.jpg'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import Sidebar from '../../components/sidebar/Sidebar'
import Button from '@mui/material/Button';
import Form from 'react-bootstrap/Form';
import Product from '../../components/product/Product';
import RelatedProduct from '../../components/product/RealtedProduct';
import { useParams } from 'react-router-dom';
import {useProductContext} from '../../context/ProductContext'
import AddToCart from '../../components/cart/AddToCart';
import { CartContext, useCartContext } from '../../context/CartContext';
import axios from 'axios';
import { fetchDataFromApi, postData } from '../../utils/Api';
import LastViewdProducts from '../../components/product/LastViewdProducts';
import { MyContext } from '../../App';
import './Details.css';



//const API = "http://localhost:4000/api/products";
//const API ="https://api.escuelajs.co/api/v1/products"

const Details = () => {
   
  //const {dispatch} = useContext(CartContext); 
  const { dispatch } = useCartContext(CartContext);
  const {getSingleProduct, isSingleLoading, singleProduct} = useProductContext();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [relatedProductsData, setRelatedProductsData] = useState([]);
  const [lastViewdProducts, setLastViewdProducts] = useState([]);
  const [cartData, setCartData] = useState({});
  
  
  const {id} = useParams();
  const navigate = useNavigate();
  const context = useContext(MyContext);
    
  
    useEffect(()=>{
        scrollTo(0,0);
        setLoading(true);

        fetchDataFromApi(`/api/products/product/${id}`).then((res1)=>{
          if (!res1 || res1.isAxiosError || !res1.id) {
            setData(null);
            setLoading(false);
            return;
          }
          setData(res1);
          setLoading(false);
          
               fetchDataFromApi(`/api/products/?subCategoryId=${res1.subCategoryId}`).then((res2)=>{
                const filterData = res2?.productList?.filter(item => item.id !==id);
                setRelatedProductsData(filterData);
                console.log("Realated Product===", filterData)
                  })

           
              
                fetchDataFromApi(`/api/lastviewd`).then((res4)=>{
                 setLastViewdProducts(res4);
                 console.log("res4--", res4) 
                  
               })
               postData('/api/lastviewd/create', res1)
          
         })
  },[id])

  useEffect(() => {
    setActiveSize(0);
    setInputValue(1);
  }, [id]);
 

  
      

  var settings = {
      dots: false,
      infinite: false,
      speed: 500,
      slidesToShow: 5,
      slidesToScroll: 1,
      Fade:false,
      arrows: context.windowWidth <  720 ? false : true,
    };
    var relatedProducts = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        Fade:true,
        arrows:true,
        autoplay:3000,
        centerMode:false
      };

    const [activeSize, setActiveSize] = useState(0);
    const [inputValue, setInputValue] = useState(1);
    const [activeTabs, setActiveTabs] = useState(0); 

    const isActive=(index)=>{
      setActiveSize(index);
    }
    
    const plus=()=>{
      const availableStock = Number(selectedVariant?.countInStock ?? data.countInStock ?? 10);
      if(inputValue < Math.min(availableStock, 10)){
      setInputValue(inputValue+1);
      }
      
    }
    const minus=()=>{
      if(inputValue!==1){
      setInputValue(inputValue-1);
      }
    }
    const userid = context.user?.userId;
   /* const showAlert=(detail)=>{
            data.productTitle=detail.data?.name
            data.image= detail.data?.images?.[0]
            data.rating=detail.data?.rating
            data.price=detail.data?.discountPrice
            data.quantity=0
            data.subTotal=0
            data.productId=detail.data?.id
            data.userId=userid
            data.vendorId=detail.data?.vendorId

            //context.addCart(detail);
            console.log("Single cart Data here-", detail)
    }*/
     const showAlert = (data, quantity = 1) =>{
      context.addCart({ ...data, quantity });
      console.log("Hurrey- Single page cart--", data)

   
  }

  const categoryName = data.category?.name || data.categoryName;
  const legacyOptions = categoryName === 'Fashion'
    ? data.productSIZE
    : categoryName === 'Grocery'
      ? data.productWEIGHT
      : categoryName === 'Electronics'
        ? data.productRAMS
        : [];
  const configurationOptions = Array.isArray(data.variants) && data.variants.length > 0
    ? data.variants
    : (legacyOptions || []).map((label) => ({ label, price: data.price, discountPrice: data.discountPrice, countInStock: data.countInStock }));
  const selectedVariant = configurationOptions[activeSize] || null;
  useEffect(() => {
    const defaultIndex = configurationOptions.findIndex((option) => option.isDefault);
    setActiveSize(defaultIndex >= 0 ? defaultIndex : 0);
    setInputValue(1);
  }, [data]);
  const regularPrice = Number(selectedVariant?.price ?? data.price) || 0;
  const salePrice = Number(selectedVariant?.discountPrice ?? data.discountPrice) || 0;
  const unitPrice = salePrice > 0 ? salePrice : regularPrice;
  const availableStock = Number(selectedVariant?.countInStock ?? data.countInStock) || 0;
  const buyAmount = unitPrice * Math.max(1, Number(inputValue) || 1);

  const getSelectedProduct = () => ({
    ...data,
    productId: data.productId || data.id || data._id,
    productTitle: data.name || data.productTitle,
    image: data.images?.[0] || data.image || '',
    price: unitPrice,
    regularPrice,
    discountPrice: selectedVariant ? Number(selectedVariant.discountPrice) || 0 : salePrice,
    countInStock: availableStock,
    variantId: selectedVariant?._id || '',
    variantLabel: selectedVariant?.label || '',
  });

  const buyNow = async () => {
    if (availableStock <= 0) return;
    const quantity = Math.max(1, Number(inputValue) || 1);
    const buyNowItem = {
      ...data,
      productId: data.productId || data.id || data._id,
      productTitle: data.name || data.productTitle,
      image: data.images?.[0] || data.image || '',
      ...getSelectedProduct(),
      price: unitPrice,
      regularPrice,
      discountPrice: selectedVariant ? Number(selectedVariant.discountPrice) || 0 : salePrice,
      variantId: selectedVariant?._id || '',
      variantLabel: selectedVariant?.label || '',
      quantity,
    };

    if (context.isLogin) {
      navigate('/checkout', { state: { buyNowItem } });
      return;
    }

    sessionStorage.setItem('pendingBuyNowItem', JSON.stringify(buyNowItem));
    navigate('/signin');
  };

  if (loading) return <section className="detailsPage"><div className="container py-5">Loading product details…</div></section>;
  if (!data || data.isAxiosError || !data.id) return <section className="detailsPage"><div className="container py-5">Product details are unavailable. <Link to="/cart">Return to cart</Link></div></section>;

  return (
    
    <>
    
    <section className='detailsPage'>
        <div className="breadcrumbWrapper mb-3">
            <div className="container-fluid detailsContainer">
                <ul className="breadcrumb breadcrumb2 ">
                    <li><Link >Home </Link> </li>
                    <li><Link >{data.category?.name}</Link> </li>
                    <li>{data.subCat?.subCatName}</li>
                </ul>
            </div>
            <hr/>
        </div>
        
        {loading && (<h2>Loading...</h2>)}
             
         
         
         
           <div className="container detailsContainer pt-3 pb-3">
          <div className="row">
                <div className="col-md-5">
                  
                  <div className="productZoom">
                    <InnerImageZoom
                      src={data?.images?.[0]}
                      zoomType="hover"
                      zoomScale={1.5}
                      fullscreenOnMobile={true}
                      hideHint={true}
                      alt="Product image"
                    />
                  </div>


                  <Slider {...settings} className='zoomSlider'>
                    <div className="item">
                      <img className='w-100' src={P_small1} alt="" />
                    </div>
                    <div className="item">
                      <img className='w-100' src={P_small2} alt="" />
                    </div>
                    <div className="item">
                      <img className='w-100' src={P_small3} alt="" />
                    </div>
                    <div className="item">
                      <img className='w-100' src={P_small4} alt="" />
                    </div>
                    <div className="item">
                      <img className='w-100' src={P_small5} alt="" />
                    </div>
                    <div className="item">
                      <img className='w-100' src={P_small6} alt="" />
                    </div>
                    
                    
                  </Slider>
                    
                </div>
                <div className="col-12 col-lg-7 productInfo">
                  <h4>{data?.name}</h4>
                   <div className="d-flex align-items-center">
                    <Rating name="read-only" value={data?.rating} readOnly />
                     <span className='text-success'>(32 Reviews)</span>
                   </div>
                   <div className="col-12 priceSec d-flex align-items-center flex-nowrap">
    <span className='text-g priceLarge'>Rs. {unitPrice}</span>
    
    <div className="ml-2 d-flex flex-column priceMini">
        {regularPrice > unitPrice && <span className='text-org'>{Math.round(((regularPrice - unitPrice) / regularPrice) * 100)}% Off</span>}
        {regularPrice > unitPrice && <span className='priceOld'>Rs {regularPrice}</span>}
    </div>
</div>
                   <p className='description'>{data?.description}
                    </p>
                    <div className="product_config d-flex align-items-center">
                      {configurationOptions.length > 0 && <span>{categoryName === 'Fashion' ? 'Size' : categoryName === 'Grocery' ? 'Weight' : categoryName === 'Electronics' ? 'Configuration' : 'Option'}</span>}


                     
                      <ul className='list list-inline mb-0 pl-4'>
                        {configurationOptions.map((option, i) => (
                          <li key={option._id || `${option.label}-${i}`} className="list-inline-item">
                            <button
                              type="button"
                              className={`tag ${activeSize === i ? 'active' : ''}`}
                              aria-pressed={activeSize === i}
                              style={activeSize === i ? { border: '2px solid #168451', backgroundColor: '#d9f4e6', color: '#0b6037', fontWeight: 700 } : undefined}
                              onClick={() => { isActive(i); setInputValue(1); }}
                            >
                              {option.label}
                            </button>
                          </li>
                        ))}

                      </ul>
                  </div>

                  <div className="addCartSection pt-3 pb-3 d-flex align-items-center flex-nowrap">
    {/* Counter stays fixed size */}
    <div className="counterSection">
        <input type="number" value={inputValue} readOnly />
        <span className='arrow plus' onClick={plus}><KeyboardArrowUpIcon/></span>
        <span className='arrow minus' onClick={minus}><KeyboardArrowDownIcon/></span>
    </div>
    
    {/* Buttons container forced to stay in one line */}
    <div className="addToCart d-flex align-items-center flex-nowrap ml-2">
        <button className='btn_addtocart' disabled={availableStock <= 0} onClick={() => {
            const selectedProduct = getSelectedProduct();
            dispatch({type:"Add", product:selectedProduct, quantity:inputValue});
            showAlert({data:selectedProduct}, inputValue);
        }}>
            <ShoppingCartOutlinedIcon/>
            <span className="btn-text">{availableStock <= 0 ? 'Unavailable' : 'Add to Cart'}</span>
        </button>
        <button className="btn_buy_now" disabled={availableStock <= 0} onClick={buyNow}>
          {availableStock <= 0 ? 'Unavailable' : `Buy at ₹${buyAmount}`}
        </button>
        
        <button className='btn_heart'><FavoriteBorderOutlinedIcon/></button>
    </div>
</div>
                </div>
              </div>

              <div className="col-12 pl-0card mt-5 p-5 detailPageTabs">
                <div className="col-12 customTabs">
                  <ul className='list list-inline'>
                    <li className='list- inline-item'>
                      <Button className={`${activeTabs === 0 && 'active'}`} onClick={()=>setActiveTabs(0)}>Description</Button>
                    </li>
                    <li className='list- inline-item'>
                      <Button className={`${activeTabs === 1 && 'active'}`} onClick={()=>setActiveTabs(1)}> Information</Button>
                    </li>
                    <li className='list- inline-item'>
                      <Button className={`${activeTabs === 2 && 'active'}`} onClick={()=>setActiveTabs(2)}>Review(30)</Button>
                    </li>
                  </ul>
                  <br/>
                  {
                    activeTabs===0 && 

                    <div className="tabContent">
                    <h5>About this item</h5>
                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam rem officia, 
                      corrupti reiciendis minima nisi modi, quasi, odio minus dolore impedit fuga eum eligendi.</p>
                      <p>Oppo K12x 5G 128 GB is simply dummy text of the printing and typesetting industry. 
                        Oppo K12x has been the industry's standard dummy text ever since the 1500s, when an 
                        unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                        <p>Oppo K12x 5G 128 GB is simply dummy text of the printing and typesetting industry. 
                        Oppo K12x has been the industry's standard dummy text ever since the 1500s, when an 
                        unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                        <br/>
                        <h5>Packaging & Parcel</h5>
                        <p>Oppo K12x 5G 128 GB is simply dummy text of the printing and typesetting industry. 
                        Oppo K12x has been the industry's standard dummy text ever since the 1500s, when an 
                        unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam rem officia, 
                      corrupti reiciendis minima nisi modi, quasi, odio minus dolore impedit fuga eum eligendi.</p>
                      <p>Oppo K12x 5G 128 GB is simply dummy text of the printing and typesetting industry. 
                        Oppo K12x has been the industry's standard dummy text ever since the 1500s, when an 
                        unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                  </div>

                  }
                  
                  {
                    activeTabs===1 &&

                    <div className="tabContent">
                    <div className="table-responsive ">
                      <table className='table table-bordered '>
                        <tbody>
                        <tr class="stand-up">
                          <th>Stand Up</th>
                        <td>
                          <p>35″L x 24″W x 37-45″H(front to back wheel)</p></td>
                        </tr>
                        <tr class="folded-wo-wheels">
                          <th>Folded (w/o wheels)</th>
                          <td>
                          <p>32.5″L x 18.5″W x 16.5″H</p>
                          </td>
                          </tr>
                          <tr class="folded-w-wheels">
                            <th>Folded (w/ wheels)</th>
                            <td>
                              <p>32.5″L x 24″W x 18.5″H</p>
                              </td>
                              </tr>
                              <tr class="door-pass-through">
                                <th>Door Pass Through</th>
                                 <td>
                                  <p>24</p>
                                  </td>
                                </tr>
                                  <tr class="frame">
                                    <th>Frame</th>
                                    <td>
                                      <p>Aluminum</p>
                                      </td>
                                      </tr>
                                      <tr class="weight-wo-wheels">
                                        <th>Weight (w/o wheels)</th>
                                        <td>
                                          <p>20 LBS</p>
                                          </td>
                                          </tr>
                                          <tr class="weight-capacity">
                                            <th>Weight Capacity</th>
                                            <td><p>60 LBS</p></td>
                                            </tr>
                                            <tr class="width">
                                              <th>Width</th>
                                              <td><p>24″</p></td>
                                              </tr>
                                              <tr class="handle-height-ground-to-handle">
                                                <th>Handle height (ground to handle)</th>
                                                <td><p>37-45″</p></td>
                                                </tr>
                                                <tr class="wheels">
                                                  <th>Wheels</th>
                                                  <td><p>12″ air / wide track slick tread</p></td>
                                                  </tr>
                                                  <tr class="seat-back-height">
                                                    <th>Seat back height</th>
                                                    <td><p>21.5″</p></td>
                                                    </tr>
                                                    <tr class="head-room-inside-canopy">
                                                      <th>Head room (inside canopy)</th>
                                                      <td><p>25″</p></td>
                                                      </tr>
                                                      <tr class="pa_color">
                                                        <th>Color</th>
                                                        <td><p>Black, Blue, Red, White</p></td>
                                                        </tr>
                                                        <tr class="pa_size">
                                                          <th>Size</th>
                                                          <td><p>M, S</p></td>
                                                          </tr>
                        </tbody>
                      
                      </table>
                    </div>
                  </div>
                  }
                  {
                    activeTabs===2 &&

                    <div className="tabContent">
                     <div className="row">
                      <div className="col-md-8">
                         <h5>Customer questions & answers</h5>
                         <br/>
                            <div className="card p-3 reviewsCard flex-row">
                              <div className="image">
                                <div className="rounded-circle">
                                <img src="https://www.shutterstock.com/image-photo/passport-photo-portrait-woman-on-260nw-2438031869.jpg" alt="" />
                              </div>
                              <span className='text-g d-block text-center font-weight-bold'>Lata</span>
                              </div>

                              <div className="info pl-6">
                                <div className="d-flex align-items-center">
                                  <h6>December 4, 2024 3.20 PM</h6>
                                  <div className="ml-auto rating">
                                    <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
                                  </div>
                                </div>
                                
                                
                                <p>The latest iteration boasts a cutting-edge processor, promising unparalleled 
                                  speed and efficiency. Furthermore, its advanced camera system captures stunning 
                                  photos and videos in any lighting condition. The device also incorporates a 
                                  vibrant display, providing an immersive visual experience for users. 
                                  </p>
                              </div>

                             </div>

                             <div className="card p-3 reviewsCard flex-row">
                              <div className="image">
                                <div className="rounded-circle">
                                <img src="https://www.shutterstock.com/image-photo/passport-photo-portrait-man-on-260nw-2445591679.jpg" alt="" />
                              </div>
                              <span className='text-g d-block text-center font-weight-bold'>Rajesh</span>
                              </div>

                              <div className="info pl-6">
                                <div className="d-flex align-items-center">
                                  <h6>December 4, 2024 3.20 PM</h6>
                                  <div className="ml-auto rating">
                                    <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
                                  </div>
                                </div>
                                
                                
                                <p>Top-notch! Performance is smooth across the board, and thermal management is 
                                  impressive. No noticeable heating even during extended usage or gaming.
                                  </p>
                              </div>

                             </div>

                             <div className="card p-3 reviewsCard flex-row">
                              <div className="image">
                                <div className="rounded-circle">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBuyy_sBvLyDj44POFJGdgs0jxLHGByewRFg&s" alt="" />
                              </div>
                              <span className='text-g d-block text-center font-weight-bold'>Shreya</span>
                              </div>

                              <div className="info pl-6">
                                <div className="d-flex align-items-center">
                                  <h6>December 4, 2024 3.20 PM</h6>
                                  <div className="ml-auto rating">
                                    <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
                                  </div>
                                </div>
                                
                                
                                <p>OxygenOS animations are super smooth—better than iOS, One UI, and Pixel in my opinion. In terms of features,
                                   OxygenOS feels more feature-rich than Pixel, but not as loaded as One UI. So, it sits somewhere between 
                                   Pixel and Samsung when it comes to software depth. 

                                  </p>
                              </div>

                             </div>
                            <br/>
                             <form className='reviewForm'>
                              <h6>Add a Review</h6>
                              <div className="form-group">
                                <textarea className='form-control' placeholder='Write a Review'></textarea>
                              </div>
                              <div className="row">
                                <div className="col-md-6">
                                  <div className="form-group">
                                    <input type="text" className='form-control' placeholder='Name'/>
                                  </div>
                                </div>

                                <div className="col-md-6">
                                  <div className="form-group">
                                    <input type="text" className='form-control' placeholder='Email'/>
                                  </div>
                                </div>


                                <div className="form-group">
                                  <Button className='btn-g btn-lg'>Submit Review</Button>
                                </div>

                              </div>
                              
                             </form>
                      </div>
                      <div className="col-md-4 rating1">
                        <h6>Customer Reviews</h6>
                        <br />
                           <div className="d-flex align-items-center">
                               <Rating name="half-rating-read" defaultValue={4.5} precision={0.5} readOnly />
                               <strong className='ml-auto'>4.5 Out of 5</strong>
                            </div>
                        <br />
                             <div className="progressBarBox d-flex align-items-center">
                              <span className='mr-3'>5 Star</span>
                                <div className="progress " style={{width:'85%'}}>
                                   <div className="progress-bar bg-success" style={{width:'75%'}}>70%</div>
                                </div>

                           </div>

                           <div className="progressBarBox d-flex align-items-center">
                              <span className='mr-3'>4 Star</span>
                                <div className="progress " style={{width:'85%'}}>
                                   <div className="progress-bar bg-success" style={{width:'65%'}}>65%</div>
                                </div>

                           </div>

                           <div className="progressBarBox d-flex align-items-center">
                              <span className='mr-3'>3 Star</span>
                                <div className="progress " style={{width:'85%'}}>
                                   <div className="progress-bar bg-success" style={{width:'55%'}}>55%</div>
                                </div>

                           </div>

                           <div className="progressBarBox d-flex align-items-center">
                              <span className='mr-3'>2 Star</span>
                                <div className="progress " style={{width:'85%'}}>
                                   <div className="progress-bar bg-success" style={{width:'35%'}}>35%</div>
                                </div>

                           </div>

                           <div className="progressBarBox d-flex align-items-center">
                              <span className='mr-3'>1 Star</span>
                                <div className="progress " style={{width:'85%'}}>
                                   <div className="progress-bar bg-success" style={{width:'25%'}}>25%</div>
                                </div>

                           </div>
                       
                      </div>
                     </div>
                      </div>
                  }
                  

                </div>

              </div>

              <div className="relatedProducts pt-2 pb-2">
                <h6 className='hd'>You might also like</h6>
                {
                  relatedProductsData?.length !==0 && <RelatedProduct tittle="REALTED PRODUCTS" 
                  data={relatedProductsData} />
                }
                

              </div>

              <div className="relatedProducts pt-2 pb-2">
                <h6 className='hd'>Recently Viewed Products</h6>
                {
                  lastViewdProducts?.length !== 0 && <LastViewdProducts data={lastViewdProducts}/>
                }
                

              </div>

        </div>
        
          
        
        

    </section>
    </>
  )
}

export default Details
