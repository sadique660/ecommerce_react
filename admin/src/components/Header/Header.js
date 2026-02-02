import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../../assets/images/logo_icon1.png'
import my_image from '../../assets/images/my_image.jpg'
import Button from '@mui/material/Button';
import { MdMenuOpen } from "react-icons/md";
import { IoMdMenu } from "react-icons/io";
import SearchBox from '../SaerchBox/SearchBox';
import { MdOutlineLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
import { FaCartShopping } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { FaRegBell } from "react-icons/fa6";
import { IoShieldHalfSharp } from "react-icons/io5";


import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import { MyContext } from '../../App';
import UserAvatarImage from '../UserAvatarImage/UserAvatarImage';


const Header = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorElnotif, setAnchorElnotif] = useState(null);
  const [anchorElemail, setAnchorElemail] = useState(null);
  const [anchorElcart, setAnchorElcart] = useState(null);
  

  const open = Boolean(anchorEl);
  const openNotif = Boolean(anchorElnotif);
  const openEmail = Boolean(anchorElemail);
  const openCart = Boolean(anchorElcart);

  const context = useContext(MyContext);
  const history = useNavigate();

  const handleClickMyAct = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClickNotif = (event) => {
    setAnchorElnotif(event.currentTarget);
  };
  const handleClickEmail = (event) => {
    setAnchorElemail(event.currentTarget);
  };
  const handleClickCart = (event) => {
    setAnchorElcart(event.currentTarget);
  };

  const handleCloseMyAct = () => {
    setAnchorEl(null);
  };
  const handleCloseNotif = () => {
    setAnchorElnotif(null);
  };
  const handleCloseEmail = () => {
    setAnchorElemail(null);
  };
  const handleCloseCart = () => {
    setAnchorElcart(null);
  };

  const logout = () =>{
    localStorage.clear();
    context.setAlertBox({
      open: true,
      color: "success",
      msg: "Logout Successfully !"
    });
    setTimeout(()=>{
       history('/');
    },2000);
   
  }

  return (
    <header>
        <div className='conatiner d-flex align-items-center'>
            <div className='row d-flex align-items-center'>
              
                <div className='col-md-2 part1'>
                    <Link to={'/dashboard'} className='logo d-flex align-items-center' >
                    <img src={logo} className='logo' alt=""/>
                    <span className='logo_text d-flex'>SHOPSTIC</span>
                      
                    

                    </Link>
                </div>
                <div className='col-md-3 part2 d-flex align-items-center ml-4'>
                  <Button className='rounded-circle'  onClick={()=>context.setIsToggleSidebar(!context.isToggleSidebar)}>
                    {context.isToggleSidebar===false ? <MdMenuOpen/> : <IoMdMenu /> }
                    </Button>
                  <SearchBox />
                </div>
                <div className='col-md-7 part3 d-flex align-items-center justify-content-end'>
                  <Button className='rounded-circle mr-3' onClick={()=>context.setThemeMode(!context.themeMode)}>
                    <MdOutlineLightMode/></Button>
                  <Button className='rounded-circle mr-3' onClick={handleClickCart} ><FaCartShopping/></Button>
                  <Menu
        anchorEl={anchorElcart}
        className='dropdown_list'
        id="account-menu"
        open={openCart}
        onClose={handleCloseCart}
        onClick={handleCloseCart}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <div className='head pl-3 pb-0'>
          <h5>Cart (12)</h5>
        </div>
        <Divider className='pb-2 mb-1'/>
        <MenuItem onClick={handleCloseCart}>
          <ListItemIcon>
            <PersonAdd fontSize="small" />
          </ListItemIcon>
          My Account Cart
        </MenuItem>
        <MenuItem onClick={handleCloseCart}>
          <ListItemIcon>
            <IoShieldHalfSharp />
          </ListItemIcon>
          Reset Password Cart
        </MenuItem>
        <MenuItem onClick={handleCloseCart}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout Cart
        </MenuItem>
      </Menu>
                  <Button className='rounded-circle mr-3' onClick={handleClickEmail}><MdOutlineEmail /></Button>
                  <Menu
        anchorEl={anchorElemail}
        className='dropdown_list'
        id="account-menu"
        open={openEmail}
        onClose={handleCloseEmail}
        onClick={handleCloseEmail}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        
        <MenuItem onClick={handleCloseEmail}>
          <ListItemIcon>
            <PersonAdd fontSize="small" />
          </ListItemIcon>
          My Account Email
        </MenuItem>
        <MenuItem onClick={handleCloseEmail}>
          <ListItemIcon>
            <IoShieldHalfSharp />
          </ListItemIcon>
          Reset Password Email
        </MenuItem>
        <MenuItem onClick={handleCloseEmail}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout Email
        </MenuItem>
      </Menu>
                  <Button className='rounded-circle mr-3' onClick={handleClickNotif}><FaRegBell/></Button>
                  <Menu
        anchorEl={anchorElnotif}
        className='dropdown_list'
        id="notifications"
        open={openNotif}
        onClose={handleCloseNotif}
        onClick={handleCloseNotif}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <div className='head pl-3 pb-0'>
          <h5>Order (12)</h5>
        </div>
        <Divider className='pb-0'/>
       <div className='scroll'>
           <MenuItem onClick={handleCloseNotif}>
            <div>
              <UserAvatarImage img={my_image} />
            </div>
           <div className='dropdownInfo'>
            <h5>
              <span>
                <b>Salman Khan </b>
                added to this favourite list
                <b>leather belt steve maughen</b>
              </span>
            </h5>
            <p className='text_sky'>Few Sec Ago</p>
           </div>
        </MenuItem>
         <MenuItem onClick={handleCloseNotif}>
            <div>
              <div className='userImg ml-2'>
                        <span className='rounded-circle mt-0'>
                          <img src={my_image} />
                        </span>
           </div>
            </div>
           <div className='dropdownInfo'>
            <h5>
              <span>
                <b>Salman Khan </b>
                added to this favourite list
                <b>leather belt steve maughen</b>
              </span>
            </h5>
            <p className='text_sky'>Few Sec Ago</p>
           </div>
        </MenuItem>
         <MenuItem onClick={handleCloseNotif}>
            <div>
              <div className='userImg ml-2'>
                        <span className='rounded-circle mt-0'>
                          <img src={my_image} />
                        </span>
           </div>
            </div>
           <div className='dropdownInfo'>
            <h5>
              <span>
                <b>Salman Khan </b>
                added to this favourite list
                <b>leather belt steve maughen</b>
              </span>
            </h5>
            <p className='text_sky'>Few Sec Ago</p>
           </div>
        </MenuItem>
         <MenuItem onClick={handleCloseNotif}>
            <div>
              <div className='userImg ml-2'>
                        <span className='rounded-circle mt-0'>
                          <img src={my_image} />
                        </span>
           </div>
            </div>
           <div className='dropdownInfo'>
            <h5>
              <span>
                <b>Salman Khan </b>
                added to this favourite list
                <b>leather belt steve maughen</b>
              </span>
            </h5>
            <p className='text_sky'>Few Sec Ago</p>
           </div>
        </MenuItem>
         <MenuItem onClick={handleCloseNotif}>
            <div>
              <div className='userImg ml-2'>
                        <span className='rounded-circle mt-0'>
                          <img src={my_image} />
                        </span>
           </div>
            </div>
           <div className='dropdownInfo'>
            <h5>
              <span>
                <b>Salman Khan </b>
                added to this favourite list
                <b>leather belt steve maughen</b>
              </span>
            </h5>
            <p className='text_sky'>Few Sec Ago</p>
           </div>
        </MenuItem>

       </div>
       <div className='btn_all_notif'>
        <Button className='btn-blue w-100'>View All Notifications</Button>
       </div>
      </Menu>
                  {
                    context.isLogin!==true ? <Link to={'/login'}><Button className='btn-blue btn-lg'>Sign In</Button> </Link>
                    :
                    <div className='myAccWrapper'>
                    <Button className='myAcc d-flex align-items-center' onClick={handleClickMyAct} >
                      <div className='userImg'>
                        <span className='rounded-circle'>
                          {/*<img src={my_image} />*/}
                          {context.user?.name?.charAt(0)}
                        </span>
                        </div>
                        <div className='userInfo'>
                          <h5>{context.user?.name}</h5>
                          <p className='mb-0'>{context.user?.email}</p>
                        </div>
                      </Button>
                      <Menu
        anchorEl={anchorEl}
        className='dropdown_list'
        id="account-menu"
        open={open}
        onClose={handleCloseMyAct}
        onClick={handleCloseMyAct}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        
        <MenuItem onClick={handleCloseMyAct}>
          <ListItemIcon>
            <PersonAdd fontSize="small" />
          </ListItemIcon>
          My Account
        </MenuItem>
        <MenuItem onClick={handleCloseMyAct}>
          <ListItemIcon>
            <IoShieldHalfSharp />
          </ListItemIcon>
          Reset Password
        </MenuItem>
        <MenuItem onClick={logout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

                  </div>

                  }
                  
                  
                </div>
            </div>
            </div>

       

    </header>
  )
}

export default Header
