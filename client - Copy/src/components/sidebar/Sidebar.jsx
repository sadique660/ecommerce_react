import React from 'react'
import fashion_icon from '../../assets/images/fashion.png'
import electronics_icon from '../../assets/images/electronics.png'
import footwear_icon from '../../assets/images/footwear.png'
import Slider from '@mui/material/Slider';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import banner8 from '../../assets/images/banner8.jpg'


function valuetext(value) {
  return `${value}°C`;
}
const label = { inputProps: { 'aria-label': 'Checkbox demo' } };


const Sidebar = () => {
    const [value, setValue] = React.useState([20, 37]);
        const handleChange = (event, newValue) => {
        setValue(newValue);
      };
  return (
        
    <>
        <div className="sidebar">
            <div className='card border-0 shadow'>
                <h5>Category</h5>
                <div className="catList">
                    <div className="catItem d-flex align-items-center">
                        <span className='img'><img src={fashion_icon} alt="" width={10} /></span>
                        <h6 className='mb-0 ml-3'>Fashion</h6>
                        <span className='d-flex align-items-center justify-content-center rounded-circle ml-auto'>30</span>
                    </div>
                </div>

                <div className="catList">
                    <div className="catItem d-flex align-items-center">
                        <span className='img'><img src={electronics_icon} alt="" width={10} /></span>
                        <h6 className='mb-0 ml-3'>Electronics</h6>
                        <span className='d-flex align-items-center justify-content-center rounded-circle ml-auto'>30</span>
                    </div>
                </div>

                <div className="catList">
                    <div className="catItem d-flex align-items-center">
                        <span className='img'><img src={footwear_icon} alt="" width={10} /></span>
                        <h6 className='mb-0 ml-3'>Footwear</h6>
                        <span className='d-flex align-items-center justify-content-center rounded-circle ml-auto'>30</span>
                    </div>
                </div>

                <div className="catList">
                    <div className="catItem d-flex align-items-center">
                        <span className='img'><img src={fashion_icon} alt="" width={10} /></span>
                        <h6 className='mb-0 ml-3'>Fashion</h6>
                        <span className='d-flex align-items-center justify-content-center rounded-circle ml-auto'>30</span>
                    </div>
                </div>

                <div className="catList">
                    <div className="catItem d-flex align-items-center">
                        <span className='img'><img src={fashion_icon} alt="" width={10} /></span>
                        <h6 className='mb-0 ml-3'>Fashion</h6>
                        <span className='d-flex align-items-center justify-content-center rounded-circle ml-auto'>30</span>
                    </div>
                </div>

                <div className="catList">
                    <div className="catItem d-flex align-items-center">
                        <span className='img'><img src={fashion_icon} alt="" width={10} /></span>
                        <h6 className='mb-0 ml-3'>Fashion</h6>
                        <span className='d-flex align-items-center justify-content-center rounded-circle ml-auto'>30</span>
                    </div>
                </div>
            </div>

            <div className='card border-0 shadow'>
                <h5>Fill by Price</h5>
                <Slider
                    min={5}
                    step={1}
                    max={10000}
                    getAriaLabel={() => 'Temperature range'}
                    value={value}
                    onChange={handleChange}
                    valueLabelDisplay="auto"
                    getAriaValueText={valuetext}
                    color="success"
                />

                <div className="d-flex pt-2 pb-2 priceRange">
                    <span>From : <strong className='text-success'>Rs.{value[0]}</strong></span>
                    <span className='ml-auto'>To : <strong className='text-success'>Rs.{value[1]}</strong></span>
                </div>

                <div className="filters">
                    <h6>Colors</h6>
                    <ul className='mb-0'>
                        <li className='d-flex ml-0'><Checkbox {...label} color='success' className='checkbox'/> <p>Red (40)</p></li>
                        <li className='d-flex ml-0'><Checkbox {...label} color='success' className='checkbox'/><p> Blue (32)</p></li>
                        <li className='d-flex ml-0'><Checkbox {...label} color='success' className='checkbox'/> <p>Green (49)</p></li>
                        <li className='d-flex ml-0'><Checkbox {...label} color='success' className='checkbox'/><p> Black (56)</p></li>
                        <li className='d-flex ml-0'><Checkbox {...label} color='success' className='checkbox'/> <p>White(16)</p></li>
                    </ul>

                </div>

                 <div className="filters">
                    <h6>Items Conditions </h6>
                    <ul className='mb-0'>
                        <li className='d-flex ml-0'><Checkbox {...label} color='success' className='checkbox'/> <p>New  (40)</p></li>
                        <li className='d-flex ml-0'><Checkbox {...label} color='success' className='checkbox'/><p> Refurbished (32)</p></li>
                        <li className='d-flex ml-0'><Checkbox {...label} color='success' className='checkbox'/> <p>Used (49)</p></li>
                        
                    </ul>

                </div>
                <div className="d-flex">
                    <Button className='btn btn-g'><FilterAltOutlinedIcon/>Filter</Button>
                </div>
                
                

            </div>
            <img src={banner8} alt="" className='w-100' />
        </div>
    </>
  )
}

export default Sidebar
