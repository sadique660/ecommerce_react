import React, { useContext, useEffect, useState } from 'react'
import './Cat_Slider.css';
import Slider from "react-slick";
import fashion_img from '../../assets/images/fashion.png'
import beauty_img from '../../assets/images/beauty.png'
import electronics_img from '../../assets/images/electronics.png'
import footwear_img from '../../assets/images/footwear.png'
import groceries_img from '../../assets/images/groceries.png'
import jewellery_img from '../../assets/images/jewellery.png'
import wellness_img from '../../assets/images/wellness.png'
import bags_img from '../../assets/images/bags.png'
import { MyContext } from '../../App';


const Cat_Slider = (props) => {
    const context = useContext(MyContext);
    const [catData, setCatData] = useState([]);

    useEffect(()=>{
        setCatData(catData);
        console.log("context Data for CatDat=== ", catData);

    },[])

    

    

    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: context.windowWidth <  720 ? 2 : 10,
        slidesToScroll: 1,
        Fade:true,
        arrows:false,
        autoplay:5000,
        centerMode:false
      };
  return (
    <>
        <div className="catSliderSection">
        <div className="container-fluid">
            <h2 className='hd'>Featured Categories</h2>
            <Slider {...settings} className='cat_sliderMain ' id='cat_sliderMain'>
                {
                    context.catData?.categoryList?.length!==0 && context.catData?.categoryList?.map((cat, index)=>{
                        return(
                            <div className="item " key={index} >
                                 <div className="info" style={{background:cat.color}}>
                                    <img src={cat.images[0]} alt="" />
                                    <h5 className='mt-3 d-flex align-items-center '>{cat.name.substr(0,7)+".."}</h5>
                                    <p>26 Items</p>
                                </div>
                             </div>

                        )

                    })
                }


                

            </Slider>
        </div>
    </div>
    </>
  )
}

export default Cat_Slider
