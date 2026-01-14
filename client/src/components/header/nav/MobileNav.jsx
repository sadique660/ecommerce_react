import React from 'react'
import Button from '@mui/material/Button';
import { IoHomeOutline } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { IoBagCheckOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import './MobileNav.css';
import { NavLink } from 'react-router-dom';



const MobileNav = () => {
  return (
    
      <div className="mobileNav fixed bottom-0 left-0 w-full md:hidden">

      <NavLink to='/' exact={true} className={({ isActive }) => isActive ? "isActive" : ""}>
      <Button className="flex flex-col w-[40px]! min-w-[40px]! items-center">
        <IoHomeOutline className="text-xl icon" />
        <span className="text-xs">Home</span>
      </Button>
      </NavLink>

      <Button className="flex flex-col w-[40px]! min-w-[40px]! items-center">
        <IoSearch className="text-xl icon" />
        <span className="text-xs">Search</span>
      </Button>

      <Button className="flex flex-col w-[40px]! min-w-[40px]! items-center">
        <FaRegHeart className="text-xl icon" />
        <span className="text-xs ">WishList</span>
      </Button>

     
      <NavLink to='/orders' exact={true} className={({ isActive }) => isActive ? "isActive" : ""}>
      <Button className="flex flex-col w-[40px]! min-w-[40px]! items-center">
        <IoBagCheckOutline className="text-xl icon" />
        <span className="text-xs">Order</span>
      </Button>
      </NavLink>

      
       <NavLink to='/myaccount' exact={true} className={({ isActive }) => isActive ? "isActive" : ""}>
      <Button className="flex flex-col w-[40px]! min-w-[40px]! items-center">
        <FiUser className="text-xl icon" />
        <span className="text-xs">Account</span>
      </Button>
      </NavLink>

    </div>

  )
}

export default MobileNav
