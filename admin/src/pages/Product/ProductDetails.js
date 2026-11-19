import React, { useRef, useState, useEffect, useContext} from 'react'
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Slider from "react-slick";
import { SiBrandfolder } from "react-icons/si";
import { BiSolidCategory } from "react-icons/bi";
import { FaTag } from "react-icons/fa6";
import { IoColorFilterSharp } from "react-icons/io5";
import { GiResize } from "react-icons/gi";
import { IoPricetag } from "react-icons/io5";
import { SiShutterstock } from "react-icons/si";
import { MdOutlineReviews } from "react-icons/md";
import { HiMiniRocketLaunch } from "react-icons/hi2";
import { Link, useParams } from "react-router-dom";
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import UserAvatarImage from '../../components/UserAvatarImage/UserAvatarImage';
import { BsFillReplyFill } from "react-icons/bs";
import { useNavigate } from 'react-router-dom';
import { fetchDataFromApi, postData, editData } from '../../utils/Api';
import { MyContext } from '../../App';




const ProductDetails = ()=>{

  const [productData, setProductData] = useState([]);
  const productSliderBig = useRef();
  const productSliderSmall = useRef();
  const [formFields, setFormFields] = useState({
      name:'',
      description:'',
      images:[],
      brand:'',
      price:0,
      discountPrice:0,
      category:{},
      subCat:'',
      countInStock:0,
      rating:0,
      isFeatured:'',
      dateCreated:''
    })

  const context = useContext(MyContext)  

  let {id} = useParams();
  useEffect(()=>{
               context.setProgress(20);
               fetchDataFromApi(`/api/products/product/${id}`).then((res)=>{
                   setProductData(res)
                   console.log(res);
                   setFormFields({
                     name:res.name,
                     description:res.description,
                     images:res.images,
                     brand:res.brand,
                     price:res.price,
                     discountPrice:res.discountPrice,
                     category:res.category,
                     countInStock:res.countInStock,
                     rating:res.rating,
                     isFeatured:res.isFeatured,
                     dateCreated:res.dateCreated
                     
                             })
                    
                    context.setProgress(100);
               })
         }, []);

    var productSliderOptions = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false
  };
var productSliderSmallOptions = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false
  };
  const goToSlide=(index)=>{
    productSliderBig.current.slickGoTo(index)
     productSliderSmall.current.slickGoTo(index)
  }


  return (
    <>
    <div className='right-content1 body'>
        <div className='card shadow border-0 p-3 mt-4 w-100 flex-row'>
                <h3 className='hd d-flex align-items-center'>Products View</h3>
                <span role="presentation"  className='ml-auto breadcrumb'>
        <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          Dashboard
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href="/material-ui/getting-started/installation/"
        >
          Products
        </Link>
        <Typography sx={{ color: 'text.primary' }}>Product View</Typography>
      </Breadcrumbs>
    </span>
                
               
        </div>

        <div className='card shadow productDetailsSection'>
            <div className='col-md-12'>
                <div className='row'>
                <div className='col-md-5'>
                    <div className='sliderWrapper pt-3 pb-3 pl-4 pr-4'>
                        <h5 className='mb-4'>Product Gallery</h5>
                        <Slider {...productSliderOptions} ref={productSliderBig} className='sliderBig mb-3'>
                        <div className='item' >
                            <img src={formFields?.images?.[0]} className='w-100'/>
                        </div>
                        {
                          /*
                          <div className='item' >
                            <img src={formFields?.images?.[1]} className='w-100'/>
                        </div>
                        <div className='item' >
                            <img src={formFields?.images?.[2]} className='w-100'/>
                        </div>

                          */
                        }
                        
                        <div className='item' >
                            <img src='https://images-cdn.ubuy.co.in/6714c4cebad4014e3367b3f1-beauty-emily-men-blazer-suit-jacket.jpg' className='w-100'/>
                        </div>
                        <div className='item' >
                            <img src='https://images-cdn.ubuy.co.in/6714c4cebad4014e3367b3f1-beauty-emily-men-blazer-suit-jacket.jpg' className='w-100'/>
                        </div>
                        <div className='item' >
                            <img src='https://images-cdn.ubuy.co.in/6714c4cebad4014e3367b3f1-beauty-emily-men-blazer-suit-jacket.jpg' className='w-100'/>
                        </div>
                    </Slider>
                     <Slider {...productSliderSmallOptions} ref={productSliderSmall} className='sliderSmall'>
                        <div className='item ' onClick={()=>goToSlide(1)}>
                            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsj6pZy5kg8uYUIeVKT51v4H2z7Hi_B4pJuj63itL-MKm9qcvNEDIPPeHILymFmdd4lnI&usqp=CAU' className='w-100'/>
                        </div>
                    
                     
                        <div className='item ' onClick={()=>goToSlide(2)}>
                            <img src='https://m.media-amazon.com/images/I/71kh8ajRhEL._UY1000_.jpg' className='w-100'/>
                        </div>
                    
                     
                        <div className='item' onClick={()=>goToSlide(3)}>
                            <img src='https://s.alicdn.com/@sc04/kf/A81ceae7dcc5148ea8b58c16f547d46094/Stylish-Checked-Blazer-Man-Business-Suit-Blazers-Jackets-for-Men-Casual-Business-2024-New-Men-s-Suit-Blazer.jpg_300x300.jpg' className='w-100'/>
                        </div>
                    
                     
                        <div className='item' onClick={()=>goToSlide(4)}>
                            <img src='https://m.media-amazon.com/images/I/415Q-6hdYnL._UY1000_.jpg' className='w-100'/>
                        </div>

                        <div className='item' onClick={()=>goToSlide(5)}>
                            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsj6pZy5kg8uYUIeVKT51v4H2z7Hi_B4pJuj63itL-MKm9qcvNEDIPPeHILymFmdd4lnI&usqp=CAU' className='w-100'/>
                        </div>
                    
                     
                        <div className='item' onClick={()=>goToSlide(6)}>
                            <img src='https://m.media-amazon.com/images/I/71kh8ajRhEL._UY1000_.jpg' className='w-100'/>
                        </div>
                    
                    </Slider>
                    </div>
                    
                </div>
                 <div className='col-md-7'>
                  <div className='pt-3 pb-3 pl-4 pr-4 ml-5 '>
                    <h5 className='mb-4'>Product Details</h5>
                    <h4>{formFields.name}</h4>
                    <div className='productInfo mt-3'>

                      <div className='row mb-2'>
                        <div className='col-sm-4 d-flex align-items-center'>
                          <span className='icon'>< SiBrandfolder/></span>
                          <span className='name'>Brand</span>
                        </div>
                        <div className='col-sm-8'>
                       <b>:</b> <span> {formFields.brand}</span>
                        </div>

                      </div>
                      <div className='row mb-2'>
                        <div className='col-sm-4 d-flex align-items-center'>
                          <span className='icon'>< BiSolidCategory/></span>
                          <span className='name'>Category</span>
                        </div>
                        <div className='col-sm-8'>
                       <b>:</b> <span>{formFields.category.color}</span>
                        </div>

                      </div>
                     
                      <div className='row mb-2'>
                        <div className='col-sm-4 d-flex align-items-center'>
                          <span className='icon'>< FaTag/></span>
                          <span className='name'>Tags</span>
                        </div>
                        <div className='col-sm-8'>
                       <b>:</b> <span>
                        <ul className='list list-inline tags small'>
                          <li className='list-inline-item'>
                            <span>SUIT</span>
                          </li>
                          <li className='list-inline-item'>
                            <span>PARTY</span>
                          </li>
                          <li className='list-inline-item'>
                            <span>SMART</span>
                          </li>
                          <li className='list-inline-item'>
                            <span>MAN</span>
                          </li>
                        </ul>
                       </span>
                        </div>

                      </div>
                      <div className='row mb-2'>
                        <div className='col-sm-4 d-flex align-items-center'>
                          <span className='icon'>< IoColorFilterSharp/></span>
                          <span className='name'>Color</span>
                        </div>
                        <div className='col-sm-8'>
                       <b>:</b> <span>
                         <ul className='list list-inline tags small'>
                          <li className='list-inline-item'>
                            <span>WHITE</span>
                          </li>
                          <li className='list-inline-item'>
                            <span>RED</span>
                          </li>
                          <li className='list-inline-item'>
                            <span>OLIVE GREEN</span>
                          </li>
                          <li className='list-inline-item'>
                            <span>NAVY BLUE</span>
                          </li>
                        </ul>
                       </span>
                        </div>

                      </div>
                      <div className='row mb-2'>
                        <div className='col-sm-4 d-flex align-items-center'>
                          <span className='icon'>< GiResize/></span>
                          <span className='name'>Size</span>
                        </div>
                        <div className='col-sm-8'>
                       <b>:</b> <span>
                        <ul className='list list-inline tags small'>
                          <li className='list-inline-item'>
                            <span>S</span>
                          </li>
                          <li className='list-inline-item'>
                            <span>M</span>
                          </li>
                          <li className='list-inline-item'>
                            <span>L</span>
                          </li>
                          <li className='list-inline-item'>
                            <span>XL</span>
                          </li>
                        </ul>
                       </span>
                        </div>

                      </div>

                      <div className='row mb-2'>
                        <div className='col-sm-4 d-flex align-items-center'>
                          <span className='icon'>< IoPricetag/></span>
                          <span className='name'>Price</span>
                        </div>
                        <div className='col-sm-8'>
                       <b>:</b> <span> Rs. {formFields.price}</span>
                        </div>

                      </div>

                      <div className='row mb-2'>
                        <div className='col-sm-4 d-flex align-items-center'>
                          <span className='icon'>< SiShutterstock/></span>
                          <span className='name'>Stock</span>
                        </div>
                        <div className='col-sm-8'>
                       <b>:</b> <span> ({formFields.countInStock}) Pieces</span>
                        </div>

                      </div>

                      <div className='row mb-2'>
                        <div className='col-sm-4 d-flex align-items-center'>
                          <span className='icon'>< MdOutlineReviews/></span>
                          <span className='name'>Review</span>
                        </div>
                        <div className='col-sm-8'>
                       <b>:</b> <span> Mens suiting</span>
                        </div>

                      </div>
                      <div className='row mb-2'>
                        <div className='col-sm-4 d-flex align-items-center'>
                          <span className='icon'>< HiMiniRocketLaunch/></span>
                          <span className='name'>Published</span>
                        </div>
                        <div className='col-sm-8'>
                       <b>:</b> <span>{formFields.dateCreated}</span>
                        </div>

                      </div>

                    </div>
                  </div>
                    
                 </div>
            </div>

            <div className='p-4'>
              <h5 className='mt-4 mb-3'>Product Description</h5>
            <p>{formFields.description}</p>

                <br/>
                <h5 className='mt-4 mb-4'>Ratings Analytics</h5>
                <div className='ratingSection'>
                  <div className='ratingRow d-flex align-items-center '>
                    <span className='col1'>5 Star</span>
                    <div className='col2'>
                       <div className="progress" style={{height:'5px'}}>
                          <div className="progress-bar" style={{width:'70%'}}></div>
                        </div>
                      
                    </div>
                    <span className='col3'>(22)</span>
                  </div>
                  <div className='ratingRow d-flex align-items-center '>
                    <span className='col1'>4 Star</span>
                    <div className='col2'>
                       <div className="progress" style={{height:'5px'}}>
                          <div className="progress-bar" style={{width:'60%'}}></div>
                        </div>
                      
                    </div>
                    <span className='col3'>(34)</span>
                  </div>
                  <div className='ratingRow d-flex align-items-center '>
                    <span className='col1'>3 Star</span>
                    <div className='col2'>
                       <div className="progress" style={{height:'5px'}}>
                          <div className="progress-bar" style={{width:'50%'}}></div>
                        </div>
                      
                    </div>
                    <span className='col3'>(17)</span>
                  </div>
                  <div className='ratingRow d-flex align-items-center '>
                    <span className='col1'>2 Star</span>
                    <div className='col2'>
                       <div className="progress" style={{height:'5px'}}>
                          <div className="progress-bar" style={{width:'40%'}}></div>
                        </div>
                      
                    </div>
                    <span className='col3'>(22)</span>
                  </div>
                    <div className='ratingRow d-flex align-items-center '>
                    <span className='col1'>1 Star</span>
                    <div className='col2'>
                       <div className="progress" style={{height:'5px'}}>
                          <div className="progress-bar" style={{width:'30%'}}></div>
                        </div>
                      
                    </div>
                    <span className='col3'>(13)</span>
                  </div>
                </div>
                <br/>

               <h5 className='mt-4 mb-4'>Customer Reviews</h5>
               <div className='reviewSection'>
                <div className='reviewRow'>
                  <div className='row'>
                    <div className='col-sm-7 d-flex'>
                      <div className='userInfo d-flex d-flex align-items-center mb-3'>
                        <UserAvatarImage img="https://i.pinimg.com/736x/68/78/29/6878296c3c782fcfa7d97e39ca0dd592.jpg" lg={true}/>
                      </div>
                      <div className='info'>
                        <h5>Md. Shahbaz</h5>
                        <span>26 min ago</span>

                      </div>
                      
                       
                    </div>
                    <div className='col-sm-5 d-flex align-items-center'>
                      <div className='ml-auto btn-reply'>
                        <Button className='btn-blue btn-big ml-auto'><BsFillReplyFill />Reply</Button>
                      </div>
                    </div>
                  
                  </div>
                   <Rating name="read-only" precision={0.5} value={4.5} readOnly />
                   
                   
                    <p className='mt-3'>Dummy has an employee rating of 4.0 out of 5 stars, based on 37 company reviews on 
                    Glassdoor which indicates that most employees have a good working experience ...</p>
                </div>

                <div className='reviewRow reply'>
                  <div className='row'>
                    <div className='col-sm-7 d-flex'>
                      <div className='userInfo d-flex d-flex align-items-center mb-3'>
                        <UserAvatarImage img="https://i.pinimg.com/736x/68/78/29/6878296c3c782fcfa7d97e39ca0dd592.jpg" lg={true}/>
                      </div>
                      <div className='info'>
                        <h5>Md. Shahbaz</h5>
                        <span>26 min ago</span>

                      </div>
                      
                       
                    </div>
                    <div className='col-sm-5 d-flex align-items-center'>
                      <div className='ml-auto btn-reply'>
                        <Button className='btn-blue btn-big ml-auto'><BsFillReplyFill />Reply</Button>
                      </div>
                    </div>
                  
                  </div>
                   <Rating name="read-only" precision={0.5} value={4.5} readOnly />
                   
                   
                    <p className='mt-3'>Dummy has an employee rating of 4.0 out of 5 stars, based on 37 company reviews on 
                    Glassdoor which indicates that most employees have a good working experience ...</p>
                </div>

                <div className='reviewRow reply'>
                  <div className='row'>
                    <div className='col-sm-7 d-flex'>
                      <div className='userInfo d-flex d-flex align-items-center mb-3'>
                        <UserAvatarImage img="https://i.pinimg.com/736x/68/78/29/6878296c3c782fcfa7d97e39ca0dd592.jpg" lg={true}/>
                      </div>
                      <div className='info'>
                        <h5>Md. Shahbaz</h5>
                        <span>26 min ago</span>

                      </div>
                      
                       
                    </div>
                    <div className='col-sm-5 d-flex align-items-center'>
                      <div className='ml-auto btn-reply'>
                        <Button className='btn-blue btn-big ml-auto'><BsFillReplyFill />Reply</Button>
                      </div>
                    </div>
                  
                  </div>
                   <Rating name="read-only" precision={0.5} value={4.5} readOnly />
                   
                   
                    <p className='mt-3'>Dummy has an employee rating of 4.0 out of 5 stars, based on 37 company reviews on 
                    Glassdoor which indicates that most employees have a good working experience ...</p>
                </div>

                <div className='reviewRow'>
                  <div className='row'>
                    <div className='col-sm-7 d-flex'>
                      <div className='userInfo d-flex d-flex align-items-center mb-3'>
                        <UserAvatarImage img="https://i.pinimg.com/736x/68/78/29/6878296c3c782fcfa7d97e39ca0dd592.jpg" lg={true}/>
                      </div>
                      <div className='info'>
                        <h5>Md. Shahbaz</h5>
                        <span>26 min ago</span>

                      </div>
                      
                       
                    </div>
                    <div className='col-sm-5 d-flex align-items-center'>
                      <div className='ml-auto btn-reply'>
                        <Button className='btn-blue btn-big ml-auto'><BsFillReplyFill />Reply</Button>
                      </div>
                    </div>
                  
                  </div>
                   <Rating name="read-only" precision={0.5} value={3.5} readOnly />
                   
                   
                    <p className='mt-3'>Dummy has an employee rating of 4.0 out of 5 stars, based on 37 company reviews on 
                    Glassdoor which indicates that most employees have a good working experience ...</p>
                </div>
               
               </div>
               <br/>

              <h5 className='mt-4 mb-4'> Review Reply</h5>
              <form className='reviewForm'>
                <textarea placeholder='Write here...'>
                  </textarea> 
                  <Button className='btn-blue btn-big w-100 mt-3'>Drop Your Reply</Button>

              </form>

            </div>

            </div>

        </div>
    </div>
    
    </>
  )
}

export default ProductDetails