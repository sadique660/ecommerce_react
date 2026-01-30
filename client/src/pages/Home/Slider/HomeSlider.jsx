import React, { useContext } from 'react'
import Slider from "react-slick";
import './HomeSlider.css';
import 'react-slick';
import HomeBanner1 from '../../../assets/images/1.jpg';
import HomeBanner2 from '../../../assets/images/2.jpg';
import HomeBanner3 from '../../../assets/images/3.jpg';
import Fade from '@mui/material/Fade';
import { MyContext } from '../../../App';




const HomeSlider = () => {
  const context = useContext(MyContext);
  
  
const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    // If width > 992, fade is false (standard slide). Else, fade is true.
    fade: true,
    arrows: context.windowWidth <  720 ? false : true,
};
  return (

    <section className='homeSlider'>
      <div className="container-fluid">
          <div className="items">
            <Slider {...settings} className='home_sliderMain'>
              <div>
                <img src={HomeBanner1} alt="" className='w-100' />
              </div>
              <div>
                <img src={HomeBanner2} alt="" className='w-100' />
              </div>
              <div>
                <img src={HomeBanner3} alt="" className='w-100' />
              </div>
            </Slider>
          </div>
        
      </div>
    </section>
  )
}

export default HomeSlider
