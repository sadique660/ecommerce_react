import React from 'react'
import './Banners.css'
import Banner1 from '../../assets/images/b1.jpg'
import Banner2 from '../../assets/images/b2.jpg'
import Banner3 from '../../assets/images/b3.jpg'
import Banner4 from '../../assets/images/b4.jpg'

const Banners = () => {
  return (
    <div className='bannerSection'>
        <div className="container-fluid">
            <div className="row">

                <div className="col-sm-3">
                    <div className="box">
                        <img src={Banner1} alt="" />
                    </div>
                    
                </div>

                <div className="col-sm-3">
                    <div className="box">
                        <img src={Banner2} alt="" />
                    </div>
                    
                </div>

                <div className="col-sm-3">
                    <div className="box">
                         <img src={Banner3} alt="" />
                    </div>
                   
                </div>

                <div className="col-sm-3">
                    <div className="box">
                        <img src={Banner4} alt="" />
                    </div>
                    
                </div>

            </div>
        </div>
    </div>
  )
}

export default Banners
