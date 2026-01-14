import React from 'react'
import { Link, Links } from 'react-router-dom'
import './Footer.css'
import icon1 from '../../assets/images/icon1.svg'
import icon2 from '../../assets/images/icon2.svg'
import icon3 from '../../assets/images/icon3.svg'
import icon4 from '../../assets/images/icon4.svg'
import icon5 from '../../assets/images/icon5.svg'
import logo from '../../assets/images/logo.jpg'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import QueryBuilderOutlinedIcon from '@mui/icons-material/QueryBuilderOutlined';
import appstoreicon from '../../assets/images/appstore-icon.png'
import googleplayicon from '../../assets/images/googleplay-icon.png'
import payment_card from '../../assets/images/payment-card.jpg'
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
const Footer = () => {
  return (
    <div className='footerWrapper'>
      <div className="footerBoxes">
        <div className="container-fluid">
          <div className="row">
            <div className="col">
              <div className="box d-flex align-items-center w-100">
                <span className='img'>
                  <img src={icon1} alt="" />
                </span>
                <div className="info">
                  <h6>Best Price & Offers</h6>
                  <p>Orders Rs.50 or more</p>
                </div>
              </div>

            </div>
            <div className="col">
              <div className="box d-flex align-items-center w-100">
                <span className='img'>
                  <img src={icon2} alt="" />
                </span>
                <div className="info">
                  <h6>Free Delivery</h6>
                  <p>Orders Rs.50 or more</p>
                </div>
              </div>
              
            </div>
            <div className="col">
              <div className="box d-flex align-items-center w-100">
                <span className='img'>
                  <img src={icon3} alt="" />
                </span>
                <div className="info">
                  <h6>Great daily deal</h6>
                  <p>Orders Rs.50 or more</p>
                </div>
              </div>
              
            </div>
            <div className="col">
              <div className="box d-flex align-items-center w-100">
                <span className='img'>
                  <img src={icon4} alt="" />
                </span>
                <div className="info">
                  <h6>Wide assortment</h6>
                  <p>Orders Rs.50 or more</p>
                </div>
              </div>
              
            </div>
            <div className="col">
              <div className="box d-flex align-items-center w-100">
                <span className='img'>
                  <img src={icon5} alt="" />
                </span>
                <div className="info">
                  <h6>Easy returns</h6>
                  <p>Orders Rs.50 or more</p>
                </div>
              </div>
              
            </div>
          </div>
        </div>

      </div>


      <footer>
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-3 part1">
              <Link to=""><img src={logo} alt="" className='logo'/></Link><br/><br/>
              <p>Awesome grocery store website template</p>
              <p><LocationOnOutlinedIcon/><strong>Address:</strong> 5171 W Campbell Ave undefined Kent, Utah 53127 United States</p>
              <p><HeadphonesOutlinedIcon/><strong>Call Us: </strong> (+91) - 540-025-124553</p>
              <p><EmailOutlinedIcon/> <strong>Email:</strong> sale@Nest.com</p>
              <p><QueryBuilderOutlinedIcon/><strong>Hours:</strong> 10:00 - 18:00, Mon - Sat</p>
            </div>

            <div className="col-md-6 part2">
              <div className="row">
                <div className="col">
                  <h4>Company</h4>
                  <ul className='footer-list mb-sm-5 mb-md-0'>
                    <li><Link to="">About us</Link></li>
                    <li><Link to="">Delivery Information</Link></li>
                    <li><Link to="">Privacy Policy</Link></li>
                    <li><Link to="">Terms & Conditions</Link></li>
                    <li><Link to="">Contact Us</Link></li>
                    <li><Link to="">Support Center</Link></li>
                  </ul>
                </div>

                <div className="col">
                  <h4>Account</h4>
                  <ul className='footer-list mb-sm-5 mb-md-0'>
                    <li><Link to="">About us</Link></li>
                    <li><Link to="">Delivery Information</Link></li>
                    <li><Link to="">Privacy Policy</Link></li>
                    <li><Link to="">Terms & Conditions</Link></li>
                    <li><Link to="">Contact Us</Link></li>
                    <li><Link to="">Support Center</Link></li>
                  </ul>
                </div>

                <div className="col">
                  <h4>Corporate</h4>
                  <ul className='footer-list mb-sm-5 mb-md-0'>
                    <li><Link to="">About us</Link></li>
                    <li><Link to="">Delivery Information</Link></li>
                    <li><Link to="">Privacy Policy</Link></li>
                    <li><Link to="">Terms & Conditions</Link></li>
                    <li><Link to="">Contact Us</Link></li>
                    <li><Link to="">Support Center</Link></li>
                  </ul>
                </div>

                <div className="col">
                  <h4>Popular</h4>
                  <ul className='footer-list mb-sm-5 mb-md-0'>
                    <li><Link to="">About us</Link></li>
                    <li><Link to="">Delivery Information</Link></li>
                    <li><Link to="">Privacy Policy</Link></li>
                    <li><Link to="">Terms & Conditions</Link></li>
                    <li><Link to="">Contact Us</Link></li>
                    <li><Link to="">Support Center</Link></li>
                  </ul>
                </div>
              </div>

            </div>

             <div className="col-md-3 part3">
              <h4>Install App</h4><br/>
              <p>From App Store or Google Play</p>
                <div className="d-flex">
                  <Link><img src={appstoreicon} alt="" width={100} /></Link>
                  <Link><img src={googleplayicon} alt=""  className='mx-2' /></Link>
                </div>
                <br/>
                <p>Secured Payment Gateways</p>
                <Link><img src={payment_card} alt="" /></Link>

             </div>
          </div>

          <hr/>
          <div className="row lastStrip">
            <div className="col-md-3">
              <p>© 2024, Ecommerce Template All rights reserved</p>
            </div>
            <div className="col-md-6 d-flex">
              <div className="m-auto d-flex align-items-center">
                <div className="phnNo d-flex align-items-center ml-auto">
                  <span className='mb-0'><HeadsetMicOutlinedIcon/></span>
                    <div className="info">
                      <h3 className='text-g mb-0'>1900 - 888</h3>
                      <p className='mb-0'>24/7 Support Center</p>

                    </div>
                </div>
              </div>

            </div>

            <div className="col-md-3 part3">
              <div className="d-flex align-items-center ml-0">
                <h6>Follow Us</h6>
                <ul className='list list-inline'>
                  <li className='list-inline-item'>
                    <Link to=''><FacebookIcon/></Link>
                  </li>
                  <li className='list-inline-item'>
                    <Link to=''><TwitterIcon/></Link>
                  </li>
                  <li className='list-inline-item'>
                    <Link to=''><WhatsAppIcon/></Link>
                  </li>
                  <li className='list-inline-item'>
                    <Link to=''><InstagramIcon/></Link>
                  </li>

                </ul>

              </div>
            </div>
          </div>

        </div>
      </footer>

    </div>
  )
}

export default Footer
