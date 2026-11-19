import React, { useContext, useState } from 'react'
import Button from '@mui/material/Button';
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { IoIosArrowForward } from "react-icons/io";
import { FaCartPlus } from "react-icons/fa";
import { FaAlgolia } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { FiLogOut } from "react-icons/fi";
import { MyContext } from '../../App';




const Sidebar = () => {
    const context = useContext(MyContext)
    const [activeTab, setActiveTab] = useState(0);
    const [isToggleSubMenu, setIsToggleSubMenu] = useState(false);
    const isOpenSubMenu = (index)=>{
        setActiveTab(index);
        setIsToggleSubMenu(!isToggleSubMenu);
        
    }
  return (
    <div className='sidebar'>
      <ul>
        <li>
            <Link to='/dashboard'><Button className={`w-100 ${activeTab===0 ? 'active': ''}`} onClick={()=>isOpenSubMenu(0)}>
            <span className='icon'>
                <TbLayoutDashboardFilled />
                </span>Dashboard
                
            </Button>
            </Link>
        </li>

         <li>
            
            <Button className={`w-100 ${activeTab===1 && isToggleSubMenu===true ? 'active': ''}`} onClick={()=>isOpenSubMenu(1)}>
            <span className='icon'>
                <FaAlgolia />
                </span>Products
                <span className='arrow'><IoIosArrowForward/>
                </span>
            </Button>
            <div className={`submenuWrapper ${activeTab===1  && isToggleSubMenu===true ?  'opensubmenu' : 'closesubmenu'}`}>
            <ul className='submenu'>
                <li>
                    <Link to='/product/list'>Product List</Link>
                    <Link to='/product/details'>Product View</Link>
                    <Link to='/product/upload'>Product Upload</Link>
                </li>

            </ul>
            </div>
        </li>


         <li>
            
            <Button className={`w-100 ${activeTab===2 && isToggleSubMenu===true ? 'active': ''}`} onClick={()=>isOpenSubMenu(2)}>
            <span className='icon'>
                <IoSettings />
                </span>Category
                <span className='arrow'><IoIosArrowForward/>
                </span>
            </Button>
            <div className={`submenuWrapper ${activeTab===2  && isToggleSubMenu===true ?  'opensubmenu' : 'closesubmenu'}`}>
            <ul className='submenu'>
                <li>
                    <Link to='/category/list'>Category List</Link>
                    <Link to='/category/add'>Add Category</Link>
                    <Link to='/subcategory/list'>Sub Category List</Link>
                    <Link to='/subcategory/add'>Add Sub Category</Link>
                    
                </li>

            </ul>
            </div>
        </li>

        <li>
           <Link to='/order'> <Button className={`w-100 ${activeTab===3 ? 'active': ''}`} onClick={()=>isOpenSubMenu(3)}>
            <span className='icon'>
                <FaCartPlus />
                </span>Orders
                <span className='arrow'><IoIosArrowForward/>
                </span>
            </Button>
            </Link>
        </li>
        
      </ul>
      <br />
      <div className='logoutWrapper'>
        <div className='logoutBox'>
        <Button variant="contained"><FiLogOut /> Logout</Button>
        </div>

      </div>
      
    </div>
  )
}

export default Sidebar
