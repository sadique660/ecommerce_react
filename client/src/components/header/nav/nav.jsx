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
import { Link, useNavigate } from 'react-router-dom';
import MobileNav from './MobileNav';

import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ClickAwayListener from '@mui/material/ClickAwayListener';



const nav = () => {
     const [subcatData, setSubCatData] = useState([]);
     const context = useContext(MyContext);

     const [value, setValue] = useState(0);
     const [categoriesOpen, setCategoriesOpen] = useState(false);
     const [categoryQuery, setCategoryQuery] = useState('');
     const { isDrawerOpen, setIsDrawerOpen } = useContext(MyContext);
     const navigate = useNavigate();
     const categories = Array.isArray(context.catData?.categoryList) ? context.catData.categoryList : [];
     const matchingCategories = categories.filter((category) =>
        category.name?.toLowerCase().includes(categoryQuery.trim().toLowerCase())
     );

     const chooseCategory = (categoryName) => {
        setCategoriesOpen(false);
        setCategoryQuery('');
        navigate('/product', { state: { categoryName: categoryName === 'All Categories' ? null : categoryName } });
     };
     const handleChange = (event, newValue) => {
         setValue(newValue);
       };
       const getId = (id)=>{
        //alert(id);

       }
    
     useEffect(()=>{
        setSubCatData(subcatData);
    },[])

     const toggleDrawer = (open) => (event) => {
        setOpenDrawer(open);
        };
     
  return (
    <div className='d-none d-md-flex align-items-center border-end pe-3 me-2    nav d-flex align-items-center'>
        <div className="container-fluid ">
            <div className="row position-relative">
                


                <div className="col-sm-3 d-flex align-items-center position-relative browse-categories">
                    <ClickAwayListener onClickAway={() => setCategoriesOpen(false)}>
                      <div className="browse-categories-control">
                        <Button
                            className="bg-g text-white catTab"
                            variant="contained"
                            startIcon={<GridViewOutlinedIcon />}
                            aria-expanded={categoriesOpen}
                            aria-haspopup="listbox"
                            onClick={() => setCategoriesOpen((open) => !open)}
                        >
                            <span className="d-none d-md-inline w-100">Browse All Categories</span>
                            <span className="d-none d-md-inline ms-2"><KeyboardArrowDownIcon /></span>
                        </Button>
                        {categoriesOpen && <div className="browse-categories-menu">
                          <input
                            type="search"
                            value={categoryQuery}
                            onChange={(event) => setCategoryQuery(event.target.value)}
                            placeholder="Search here..."
                            aria-label="Search categories"
                          />
                          <ul role="listbox" aria-label="Categories">
                            <li role="option" aria-selected="false" onClick={() => chooseCategory('All Categories')}>All Categories</li>
                            {matchingCategories.map((category) => <li
                              role="option"
                              aria-selected="false"
                              key={category.id || category._id || category.name}
                              onClick={() => chooseCategory(category.name)}
                            >{category.name}</li>)}
                            {!matchingCategories.length && <li className="no-categories-found">No categories found</li>}
                          </ul>
                        </div>}
                      </div>
                    </ClickAwayListener>
                    </div>

            {/* --- MOBILE TOGGLE BUTTON --- */}
            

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

                {/* --- MOBILE DRAWER CONTENT --- */}
        <Drawer 
    anchor="left" 
    open={isDrawerOpen} 
    onClose={() => setIsDrawerOpen(false)}
>
    <div className="mobile-menu-width" style={{ width: '280px' }}>
        
        {/* --- DRAWER HEADER WITH CLOSE BUTTON --- */}
        <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
            <h3 className="mb-0" style={{ fontSize: '20px', fontWeight: '700' }}>Menu</h3>
            <IconButton onClick={() => setIsDrawerOpen(false)} color="inherit">
                <CloseIcon />
            </IconButton>
        </div>

        {/* --- MENU LINKS --- */}
        <ul className='list-unstyled p-3'>
            <li className="mb-2">
                <Link to='/' className="nav-link" onClick={() => setIsDrawerOpen(false)}>
                    Home
                </Link>
            </li>
            
            {context.subcatData?.subcategoryList?.slice(2, 10)?.map((item, index) => (
                <li className="mb-2" key={index}>
                    <Link 
                        to={`subcatData/${item?.id}`} 
                        className="nav-link" 
                        onClick={() => setIsDrawerOpen(false)}
                    >
                        {item.subCatName}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
</Drawer>
            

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
