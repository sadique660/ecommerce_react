import React, { useContext, useEffect, useState } from 'react'
import '../nav/nav.css'
import Button from '@mui/material/Button';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined';
import Fruits_image from '../../../assets/images/fruits_offer.jpeg'
import { MyContext } from '../../../App';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import {Link, useParams } from 'react-router-dom';
import MobileNav from './MobileNav';



const nav = () => {
     const [subcatData, setSubCatData] = useState([]);
     const context = useContext(MyContext);

     const [value, setValue] = useState(0);
     const handleChange = (event, newValue) => {
         setValue(newValue);
       };
       const getId = (id)=>{
        //alert(id);

       }

     useEffect(()=>{
        setSubCatData(subcatData);

     },[])
     
  return (
    <div className='nav d-flex align-items-center'>
        <div className="container-fluid ">
            <div className="row position-relative">
                <div className="col-sm-3 part1 d-flex align-items-center">
                    <Button className='bg-g text-white catTab'><GridViewOutlinedIcon/>&nbsp;Browse All Categories <KeyboardArrowDownIcon/></Button>
                </div>
                <div className="col-sm-7 part2 position-static">
                    <nav>
                        <ul className='list list-inline mb-0'>
                            <li className='list inline-item'>
                                <Button><Link to='/'>Home</Link></Button>
                            </li>
                            {
                                context.subcatData?.subcategoryList?.length!==0 && context.subcatData?.subcategoryList?.slice(2,10)?.map((item, index)=>{
                                    
                                    return(
                                        <li className='list inline-item' key={index}>
                                            <Button onClick={()=>getId(item.id)}><Link to={`subcatData/${item?.id}`}>{item.subCatName}</Link></Button>
                                         </li>

                                    )
                                })
                            }
                            
                           
                           
                            
                            
                        </ul>
                    </nav>
                </div>
                <div className="col-sm-2 part3 d-flex align-items-center">
                    <div className="phnNo d-flex align-items-center ml-auto">
                        <span className='mb-0'><HeadsetMicOutlinedIcon/></span>
                        
                        <div className="info">
                            <h3 className='text-g mb-0'>1900 - 888</h3>
                            <p className='mb-0'>24/7 Support Center</p>

                        </div>
                    </div>
                    
                    
                </div>
            </div>

        </div>
                    {
                        context.windowWidth < 992 && <MobileNav/>
                    }
    </div>
  )
}

export default nav
