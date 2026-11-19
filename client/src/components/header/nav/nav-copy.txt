import React from 'react'
import '../nav/nav.css'
import Button from '@mui/material/Button';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import Link from '@mui/material/Link';
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined';
import Fruits_image from '../../../assets/images/fruits_offer.jpeg'

const nav = () => {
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
                                <Button><Link>Home</Link></Button>
                            </li>
                            <li className='list inline-item'>
                                <Button><Link>About</Link></Button>
                            </li>
                            <li className='list inline-item'>
                                <Button><Link>Shop</Link></Button>
                            </li>
                            <li className='list inline-item'>
                                <Button><Link>Vendors</Link></Button>
                            </li>
                            <li className='list inline-item position-static'>
                                <Button><Link>Mega Menu <KeyboardArrowDownIcon className='down_arrow'/></Link></Button>

                                <div className="dropdown_menu mega_menu w-100">
                                    <div className="row">
                                        <div className="col">
                                            <h4 className='text-g'>Fruits & Vegetables</h4>
                                            <ul className='list-item'>
                                                <li><Link to="">Mango</Link></li>
                                                <li><Link to="">Banana</Link></li>
                                                <li><Link to="">Papaya</Link></li>
                                                <li><Link to="">Apple</Link></li>
                                                <li><Link to="">Pomegranate</Link></li>
                                                <li><Link to="">Grapes</Link></li>

                                            </ul>
                                        </div>
                                        <div className="col">
                                            <h4 className='text-g'>Breakfast & Diary</h4>
                                            <ul className='list-item'>
                                                <li><Link to="">Butter Bread</Link></li>
                                                <li><Link to="">Naan</Link></li>
                                                <li><Link to="">Jam Chapati</Link></li>
                                                <li><Link to="">Cream Milk</Link></li>
                                                <li><Link to="">Peanut Butter</Link></li>
                                                <li><Link to="">Corn Flakes</Link></li>

                                            </ul>
                                        </div>
                                        <div className="col">
                                            <h4 className='text-g '>Meat & Seafood</h4>
                                            <ul className='list-item'>
                                                <li><Link to="">Chicken</Link></li>
                                                <li><Link to="">Mutton</Link></li>
                                                <li><Link to="">Fish</Link></li>
                                                <li><Link to="">Egg</Link></li>
                                                <li><Link to="">Rohu</Link></li>
                                                <li><Link to="">Katla Sea</Link></li>

                                            </ul>
                                        </div>
                                        <div className="col">
                                            <img src={Fruits_image} alt="" className='w-120 h-100' />
                                        </div>
                                    </div>
                                    
                                </div>

                            </li>
                            <li className='list inline-item'>
                                <Button><Link>Blog</Link></Button>
                            </li>
                            <li className='list '>
                                <Button><Link>Pages <KeyboardArrowDownIcon className='down_arrow'/></Link></Button>
                                <div className="dropdown_menu ">
                                    <ul> 
                                        <li><Button><Link to="/about">About Us</Link></Button></li>
                                        <li><Button><Link to="/About">Contact</Link></Button></li>
                                        <li><Button><Link to="/about">My Accont</Link></Button></li>
                                        <li><Button><Link to="/about">Login</Link></Button></li>
                                        <li><Button><Link to="/about">Register</Link></Button></li>
                                        <li><Button><Link to="/about">Forgot Password</Link></Button></li>
                                        <li><Button><Link to="/about">Purchase Guide</Link></Button></li>
                                        <li><Button><Link to="/about">Privacy Policy</Link></Button></li>
                                        <li><Button><Link to="/about">Terms of Service</Link></Button></li>
                                        <li><Button><Link to="/about">404 Page</Link></Button></li>
                                    </ul>
                                </div>
                            </li>
                            <li className='list inline-item'>
                                <Button><Link>Contact</Link></Button>
                            </li>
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
      
    </div>
  )
}

export default nav
