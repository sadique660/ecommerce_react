import React, { useState } from 'react'
import { BsThreeDotsVertical } from "react-icons/bs";
import Button from '@mui/material/Button';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { IoTimerOutline } from "react-icons/io5";



const ITEM_HEIGHT = 48;

const DashboardBox = (props) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Button className="dashboardbox" 
    style={{backgroundImage:`linear-gradient(to right, ${props.color?.[0]}, ${props.color?.[1]})`}}>
      {
        props.grow === true ?
        <span className='chart'><TrendingUpIcon/></span>
        :
        <span className='chart'><TrendingDownIcon/></span>
      }
        <div className='d-flex w-100'>
            <div className='col1'>
                <h5 className='text-white'>Total Users</h5>
                <span className='text-white'>256</span>
            </div>
            <div className='icon'>
                <span className='icon_logo'>
                {props.icon}
                </span>
            </div>

        </div>

        <div className='d-flex align-items-center w-100 bottomElem'>
          <h6 className='text-white mb-0 mt-0'>Last Month</h6>
          <div className='ml-auto toggleWrapper'>
            <Button className='toggle_icon' onClick={handleClick}><BsThreeDotsVertical/></Button>

            <Menu
        id="dropdown_menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: {
            style: {
              maxHeight: ITEM_HEIGHT * 4.5,
              width: '20ch',
            },
          },
          list: {
            'aria-labelledby': 'long-button',
          },
        }}
      >
        
          <MenuItem onClick={handleClose}>
            <IoTimerOutline/>Last Day
          </MenuItem>
           <MenuItem   onClick={handleClose}>
            <IoTimerOutline/>Last Week
          </MenuItem>
           <MenuItem  onClick={handleClose}>
            <IoTimerOutline/>Last Month
          </MenuItem>
          <MenuItem  onClick={handleClose}>
            <IoTimerOutline/>Last Year
          </MenuItem>
        
      </Menu>
          </div>
          
        </div>
    </Button>
  )
}

export default DashboardBox