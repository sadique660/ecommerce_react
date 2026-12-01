import React, { useCallback, useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../../assets/images/logo_icon1.png'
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
import { fetchDataFromApi } from '../../utils/Api';


const Header = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorElnotif, setAnchorElnotif] = useState(null);
  const [anchorElemail, setAnchorElemail] = useState(null);
  const [anchorElcart, setAnchorElcart] = useState(null);
  const [orderNotifications, setOrderNotifications] = useState([]);
  const [seenNotificationIds, setSeenNotificationIds] = useState([]);
  const [cartNotifications, setCartNotifications] = useState([]);
  const [seenCartNotificationIds, setSeenCartNotificationIds] = useState([]);
  

  const open = Boolean(anchorEl);
  const openNotif = Boolean(anchorElnotif);
  const openEmail = Boolean(anchorElemail);
  const openCart = Boolean(anchorElcart);

  const context = useContext(MyContext);
  const history = useNavigate();
  const vendorId = context.user?.userId;
  const notificationStorageKey = `seen-order-notifications-${vendorId || 'guest'}`;
  const cartNotificationStorageKey = `seen-cart-notifications-${vendorId || 'guest'}`;

  useEffect(() => {
    try {
      const storedIds = JSON.parse(localStorage.getItem(notificationStorageKey) || '[]');
      setSeenNotificationIds(Array.isArray(storedIds) ? storedIds : []);
    } catch {
      setSeenNotificationIds([]);
    }
  }, [notificationStorageKey]);

  useEffect(() => {
    try {
      const storedIds = JSON.parse(localStorage.getItem(cartNotificationStorageKey) || '[]');
      setSeenCartNotificationIds(Array.isArray(storedIds) ? storedIds : []);
    } catch {
      setSeenCartNotificationIds([]);
    }
  }, [cartNotificationStorageKey]);

  const loadOrderNotifications = useCallback(async () => {
    if (!vendorId) {
      setOrderNotifications([]);
      return;
    }
    const result = await fetchDataFromApi(`/api/order/vendor/${vendorId}/products`);
    if (Array.isArray(result)) setOrderNotifications(result);
  }, [vendorId]);

  useEffect(() => {
    loadOrderNotifications();
    const intervalId = window.setInterval(loadOrderNotifications, 30000);
    return () => window.clearInterval(intervalId);
  }, [loadOrderNotifications]);

  const loadCartNotifications = useCallback(async () => {
    if (!vendorId) {
      setCartNotifications([]);
      return;
    }
    const result = await fetchDataFromApi(`/api/cart/vendor/${vendorId}`);
    if (Array.isArray(result)) setCartNotifications(result);
  }, [vendorId]);

  useEffect(() => {
    loadCartNotifications();
    const intervalId = window.setInterval(loadCartNotifications, 30000);
    return () => window.clearInterval(intervalId);
  }, [loadCartNotifications]);

  const notificationId = (order) => String(order.paymentId || order.orderId || order._id || '');
  const unreadNotificationCount = orderNotifications.filter((order) => !seenNotificationIds.includes(notificationId(order))).length;
  const markNotificationsSeen = () => {
    const ids = orderNotifications.map(notificationId).filter(Boolean);
    setSeenNotificationIds(ids);
    localStorage.setItem(notificationStorageKey, JSON.stringify(ids));
  };
  const cartNotificationId = (item) => `${item._id || item.id || ''}:${item.quantity || 0}:${item.updatedAt || item.createdAt || ''}`;
  const unreadCartNotificationCount = cartNotifications.filter((item) => !seenCartNotificationIds.includes(cartNotificationId(item))).length;
  const markCartNotificationsSeen = () => {
    const ids = cartNotifications.map(cartNotificationId).filter((id) => !id.startsWith(':'));
    setSeenCartNotificationIds(ids);
    localStorage.setItem(cartNotificationStorageKey, JSON.stringify(ids));
  };
  const openCartNotifications = (event) => {
    setAnchorElcart(event.currentTarget);
    markCartNotificationsSeen();
  };
  const openNotifications = (event) => {
    setAnchorElnotif(event.currentTarget);
    markNotificationsSeen();
  };
  const notificationTime = (value) => {
    if (!value) return 'Order received';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Order received';
    const elapsed = Math.max(0, Date.now() - date.getTime());
    const minutes = Math.floor(elapsed / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min${minutes === 1 ? '' : 's'} ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;
    return date.toLocaleDateString();
  };
  const cartNotificationTime = (item) => item.updatedAt || item.createdAt
    ? notificationTime(item.updatedAt || item.createdAt)
    : 'Currently in cart';

  const handleClickMyAct = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClickEmail = (event) => {
    setAnchorElemail(event.currentTarget);
  };
  const handleClickCart = openCartNotifications;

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
                  <Button className='rounded-circle mr-3 notificationBell' onClick={handleClickCart} aria-label={`Customer cart notifications${unreadCartNotificationCount ? `, ${unreadCartNotificationCount} unread` : ''}`}>
                    <FaCartShopping/>{unreadCartNotificationCount > 0 && <span className="notificationBadge">{unreadCartNotificationCount > 99 ? '99+' : unreadCartNotificationCount}</span>}
                  </Button>
                  <Menu
        anchorEl={anchorElcart}
        className='dropdown_list'
        id="cart-notifications"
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
        <div className='head pl-3 pb-0'><h5>Products in Customer Carts ({cartNotifications.length})</h5></div>
        <Divider className='pb-0'/>
        <div className='scroll'>
          {cartNotifications.length ? cartNotifications.slice(0, 20).map((item) => {
            const itemKey = cartNotificationId(item);
            return <MenuItem key={itemKey} onClick={handleCloseCart} className="orderNotificationItem">
              <Avatar className="notificationAvatar" src={item.image || undefined}>{(item.customerName || 'Customer').charAt(0).toUpperCase()}</Avatar>
              <div className="dropdownInfo">
                <h5><b>{item.customerName || 'A customer'}</b> added <b>{item.productTitle || 'a product'}</b> to their cart</h5>
                <p className="text_sky">Qty {Number(item.quantity) || 1} | {cartNotificationTime(item)}{!seenCartNotificationIds.includes(itemKey) ? ' | New' : ''}</p>
              </div>
            </MenuItem>;
          }) : <div className="notificationEmpty">{vendorId ? 'No products from your catalog are in customer carts.' : 'Sign in to see customer cart activity.'}</div>}
        </div>
        <div className='btn_all_notif'><Button className='btn-blue w-100' onClick={() => history('/product/list')}>Manage Your Products</Button></div>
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
                  <Button className='rounded-circle mr-3 notificationBell' onClick={openNotifications} aria-label={`Order notifications${unreadNotificationCount ? `, ${unreadNotificationCount} unread` : ''}`}>
                    <FaRegBell/>{unreadNotificationCount > 0 && <span className="notificationBadge">{unreadNotificationCount > 99 ? '99+' : unreadNotificationCount}</span>}
                  </Button>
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
        <div className='head pl-3 pb-0'><h5>Orders ({orderNotifications.length})</h5></div>
        <Divider className='pb-0'/>
       <div className='scroll'>
        {orderNotifications.length ? orderNotifications.slice(0, 20).map((order) => {
          const products = order.products || [];
          const productNames = products.map((product) => product.productTitle).filter(Boolean);
          const orderKey = notificationId(order);
          return <MenuItem key={orderKey} onClick={() => history('/order')} className="orderNotificationItem">
            <Avatar className="notificationAvatar">{(order.name || 'Customer').charAt(0).toUpperCase()}</Avatar>
            <div className="dropdownInfo">
              <h5><b>{order.name || 'A customer'}</b> placed an order for <b>{productNames.slice(0, 2).join(', ') || `${products.length} product${products.length === 1 ? '' : 's'}`}</b>{productNames.length > 2 ? ` and ${productNames.length - 2} more` : ''}</h5>
              <p className="text_sky">{notificationTime(order.date)}{!seenNotificationIds.includes(orderKey) ? ' · New' : ''}</p>
            </div>
          </MenuItem>;
        }) : <div className="notificationEmpty">{vendorId ? 'No customer orders yet.' : 'Sign in to see your order notifications.'}</div>}
       </div>
       <div className='btn_all_notif'>
        <Button className='btn-blue w-100' onClick={() => history('/order')}>View All Orders</Button>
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
