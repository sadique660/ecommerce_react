import React from 'react'
import './Banners.css'
import Banner1 from '../../assets/images/b1.jpg'
import Banner2 from '../../assets/images/b2.jpg'
import Banner3 from '../../assets/images/b3.jpg'
import Banner4 from '../../assets/images/b4.jpg'

const Banners = () => {
  return (
    <div className='bannerSection py-3 mb-0 mb-md-4'>
    <div className="container-fluid">
        {/* g-2 for mobile (small gap), g-md-3 for tablet+ (larger gap) */}
        <div className="row g-3 g-md-3 mt-0">

            <div className="col-6 col-lg-3">
                <div className="box">
                    <img src={Banner1} alt="Banner 1" className="w-100 rounded" />
                </div>
            </div>

            <div className="col-6 col-lg-3">
                <div className="box">
                    <img src={Banner2} alt="Banner 2" className="w-100 rounded" />
                </div>
            </div>

            <div className="col-6 col-lg-3">
                <div className="box">
                    <img src={Banner3} alt="Banner 3" className="w-100 rounded" />
                </div>
            </div>

            <div className="col-6 col-lg-3">
                <div className="box">
                    <img src={Banner4} alt="Banner 4" className="w-100 rounded" />
                </div>
            </div>

        </div>
    </div>
</div>
  )
}

export default Banners
