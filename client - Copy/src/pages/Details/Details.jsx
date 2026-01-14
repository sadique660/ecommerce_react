import React, { useState, useEffect, useContext } from 'react'
import {Link} from 'react-router-dom'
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
import CompareArrowsOutlinedIcon from '@mui/icons-material/CompareArrowsOutlined';
import Sidebar from '../../components/sidebar/Sidebar'
import Button from '@mui/material/Button';
import Form from 'react-bootstrap/Form';
import Product from '../../components/product/Product';
import RelatedProduct from '../../components/product/RealtedProduct';
import { useParams } from 'react-router-dom';
import {useProductContext} from '../../context/ProductContext'
import AddToCart from '../../components/cart/AddToCart';
import { CartContext } from '../../context/CartContext';
import axios from 'axios';


const API = "http://localhost:4000/api/products";
//const API ="https://api.escuelajs.co/api/v1/products"

const Details = () => {
   
  const {dispatch} = useContext(CartContext); 
  const {getSingleProduct, isSingleLoading, singleProduct} = useProductContext();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  
  
  const {id} = useParams();
 
    
  
    useEffect(()=>{
        scrollTo(0,0);
          
        //setData(singleProduct);  
        getSingleProduct(`${API}/${id}`).then((res)=>{
          setData(singleProduct);
          
        }) 
      },[])
 

  
      

  var settings = {
      dots: false,
      infinite: false,
      speed: 500,
      slidesToShow: 5,
      slidesToScroll: 1,
      Fade:false,
      arrows:true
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
      setInputValue(inputValue+1);
    }
    const minus=()=>{
      if(inputValue!==1){
      setInputValue(inputValue-1);
      }
    }

    

  return (
    
    <>
    {isSingleLoading && (<h2>Loading...</h2>)}
    <section className='detailsPage'>
        <div className="breadcrumbWrapper mb-3">
            <div className="container-fluid detailsContainer">
                <ul className="breadcrumb breadcrumb2 ">
                    <li><Link >Home </Link> </li>
                    <li><Link >Electronics & Gadgets</Link> </li>
                    <li>Mobile</li>
                </ul>
            </div>
            <hr/>
        </div>
        {console.log("Here you are ..", singleProduct)}
         <h2>{singleProduct.name}</h2>
         <img src={singleProduct?.images[0]}/>
         
         {/* 
           <div className="container detailsContainer pt-3 pb-3">
          <div className="row">
                <div className="col-md-5">
                  
                  <div className="productZoom">
                    <InnerImageZoom zoomType='hover' zoomScale='1' src={data.images[0]}  />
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
                <div className="col-md-7 productInfo">
                  <h4>{singleProduct.name}</h4>
                   <div className="d-flex align-items-center">
                     <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
                     <span className='text-success'>(32 Reviews)</span>
                   </div>
                   <div className="priceSec d-flex align-items-center">
                    <span className='text-g priceLarge'>{singleProduct.discountPrice}</span>
                    <div className="ml-1 d-flex flex-coloumn priceMini">
                      <span className='text-org'>{singleProduct.discount}% Off</span>
                      <span className='priceOld'>Rs {singleProduct.price}</span>
                    </div>

                   </div>
                   <p>{singleProduct.description}
                    </p>
                    <div className="product_config d-flex align-items-center">
                      <span>RAM/Storage</span>
                      <ul className='list list-inline mb-0 pl-4'>
                        
                        <li className='list-inline-item'><a className={`tag ${activeSize ===0 ? `active` : ''}`} 
                        onClick={()=>isActive(0)}>8GB / 128</a></li>
                        <li className='list-inline-item'><a className={`tag ${activeSize ===1 ? `active` : ''}`} 
                        onClick={()=>isActive(1)}>4GB / 128</a></li>
                        <li className='list-inline-item'><a className={`tag ${activeSize ===2 ? `active` : ''}`} 
                        onClick={()=>isActive(2)}>8GB / 256</a></li>
                        <li className='list-inline-item'><a className={`tag ${activeSize ===3 ? `active` : ''}`} 
                        onClick={()=>isActive(3)}>12GB / 256</a></li>

                      </ul>
                  </div>

                  <div className="addCartSection pt-3 pb-3 d-flex align-items-center">
                    <div className="counterSection">
                      <input type="number" value={inputValue} />
                      <span className='arrow plus' onClick={plus}><KeyboardArrowUpIcon/></span>
                      <span className='arrow minus' onClick={minus}><KeyboardArrowDownIcon/></span>

                    </div>
                    
                    <div className="addToCart">
                    
                   <button className='btn_addtocart'  onClick={()=>dispatch({type:"Add", product:singleProduct})}>
                    <ShoppingCartOutlinedIcon/>Add to Cart</button>
                    
                       <button className='btn_heart'><FavoriteBorderOutlinedIcon/></button>
                       <button className='btn_compare'><CompareArrowsOutlinedIcon/></button>
                    </div>
                    
                  </div>
                </div>
              </div>

              <div className="card mt-5 p-5 detailPageTabs">
                <div className="customTabs">
                  <ul className='list list-inline'>
                    <li className='list- inline-item'>
                      <Button className={`${activeTabs === 0 && 'active'}`} onClick={()=>setActiveTabs(0)}>Description</Button>
                    </li>
                    <li className='list- inline-item'>
                      <Button className={`${activeTabs === 1 && 'active'}`} onClick={()=>setActiveTabs(1)}>Additional Information</Button>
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

              <div className="relatedProducts pt-5 pb-5">
                <h6 className='hd'>Related Products</h6>
                <RelatedProduct />

              </div>

        </div>
        */}
          
        
        

    </section>
    </>
  )
}

export default Details
