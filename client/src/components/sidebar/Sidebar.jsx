import React, { useContext, useEffect, useState } from 'react'
import fashion_icon from '../../assets/images/fashion.png'
import electronics_icon from '../../assets/images/electronics.png'
import footwear_icon from '../../assets/images/footwear.png'
import Slider from '@mui/material/Slider';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import banner8 from '../../assets/images/banner8.jpg'
import { MyContext } from '../../App';
import { Link } from 'react-router-dom';
import { fetchDataFromApi } from '../../utils/Api';
import './Sidebar.css';

import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';






const Sidebar = () => {
    const [value, setValue] = React.useState([20, 37]);
    const [catData, setCatData] = useState([]);
    const [catName, setCatName] = useState([]);
    const context = useContext(MyContext); 
    const { isDrawerOpen, setIsDrawerOpen } = useContext(MyContext);
    //const catid='';


        const handleChange = (event, newValue) => {
        setValue(newValue);
      };

      function valuetext(value) {
        return `${value}°C`;
         }
        const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
        
        const getCatId =(cat)=>{
            //alert(cat);
            setCatName(cat);
            //props.filterData();
             fetchDataFromApi(`/api/products?categoryName=${cat}`).then((res)=>{
                context.setSearchData(res);
             })


        }

        useEffect(()=>{
            fetchDataFromApi(`/api/products?categoryName=${catName}`).then((res)=>{
                console.log("cat huhu-",res)
            })
            //setCatData(catData);
           // console.log("catId===", catId);
        },[])

  return (
        
    <>
        <div className="sidebar">
            <div className='card border-0 shadow'>
                <h5>Category</h5>

               
                {
                    context.catData?.categoryList?.length!==0 && context.catData?.categoryList?.map((item, index)=>{
                        return(
                 <div className="catList" key={index}>
                    <Link  onClick={()=>getCatId(item.name)}>
                    <div className="catItem d-flex align-items-center">
                        <span className='img'>
    {/* Increased width from 10 to 25-30 for better visibility on mobile */}
                            <img src={item.images?.[0]} alt={item.name} width={30} style={{objectFit: 'contain'}} />
                        </span>
                        <h6 className='mb-0 ml-3'>{item?.name}</h6>
                        
                    </div>
                    </Link>
                </div>

                        )
                    })
                }
                

                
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

        {/* --- MOBILE DRAWER CONTENT --- */}
                
    </>
  )
}

export default Sidebar
