import React, { useContext, useEffect, useState } from 'react'
import logo_icon from '../../assets/images/logo_icon_blue.png'
import pattern from '../../assets/images/pattern_image.jpg'
import { MyContext } from '../../App'
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import Button from '@mui/material/Button';
import { Link, useNavigate } from 'react-router-dom';
import google_icon from '../../assets/images/google_iconF.png'
import { FaUserCircle } from "react-icons/fa";
import { IoShieldCheckmark } from "react-icons/io5";
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { FaPhoneAlt } from "react-icons/fa";
import { postData } from '../../utils/Api';
import CircularProgress from '@mui/material/CircularProgress';





const SignUp = () => {
  const context = useContext(MyContext);
    const [inputIndex, setInputIndex] = useState(null);
    const [isShowPassword, setIsShowPassword] = useState(false)
    const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading]= useState(false)
    const [data, setData] = useState([]);
    const [formFields, setFormFields] = useState({
      name:'',
      phone:'',
      email:'',
      password:'',
      confirmPassword:'',
      isAdmin:true
    });

    const history = useNavigate();
    const focusInput=((index)=>{
      setInputIndex(index)
    })
    useEffect(()=>{
      context.setisRemoveSidebarAndHeader(true);
    },[])

    const onChangeInput=(e)=>{
      setFormFields(()=>({
        ...formFields,
        [e.target.name]:e.target.value,
        
      }))
    }
    

    const signup=(e)=>{
      e.preventDefault();
    
       if(formFields.name==='')
        {
            context.setAlertBox({
            open:true,
            color:"error",
            msg:"Namecant be blank !"
           })
           return false;
        }
        if(formFields.email==='')
        {
            context.setAlertBox({
            open:true,
            color:"error",
            msg:"Email cant be blank !"
           })
           return false;
        }
        if(formFields.phone==='')
        {
            context.setAlertBox({
            open:true,
            color:"error",
            msg:"Phone cant be blank !"
           })
           return false;
        }
        if(formFields.password==='')
        {
            context.setAlertBox({
            open:true,
            color:"error",
            msg:"Password cant be blank !"
           })
           return false;
        }
        if(formFields.confirmPassword==='')
        {
            context.setAlertBox({
            open:true,
            color:"error",
            msg:"Confirm Password be blank !"
           })
           return false;
        }
        if(formFields.confirmPassword!==formFields.password)
        {
            context.setAlertBox({
            open:true,
            color:"error",
            msg:"Password doesnot match !"
           })
           return false;
        }
        setIsLoading(true);
        postData('/api/user/signup', formFields).then((res)=>{
          setIsLoading(false);
          //console.log(formFields);
          context.setAlertBox({
            open:true,
            color:"success",
            msg:"User Created Successfully !"
        });

        setTimeout(()=>{
          history("/login");
        }, 2000)
          
        })
    .catch((err) => {
        console.error("ERROR from postData:", err);
        setIsLoading(false);

        context.setAlertBox({
          open: true,
          color: "error",
          msg: err.message && "User Already Exist .."
        });
      });

    }
       
       
      



    return (
     <>
     <img src={pattern} className='loginPattern w-100' />
      <section className='loginSection signupSection w-100'>
        <div className='row'>
            <div className='col-md-8 d-flex align-items-center justify-content-center part1'>
                <div className='header'>
                     <h1>Best UX UI <span className='text-sky'>Fashion Ecommerce </span> Dashboard & Admin Panel</h1><br/>
                     <p>Shopstic, or electronic commerce, is the buying and selling of goods and services over the internet using online platforms like websites and mobile apps. It replaces traditional, face-to-face commerce by allowing businesses and consumers to interact and conduct transactions digitally, offering convenience, 24/7 availability, and access to a global market. </p>
                </div>
               
               

            </div>
            <div className='col-md-4 pr-0'>
               <div className='loginBox ml-100'>
          <div className='logo text-center'>
            <img src={logo_icon} width='60px' />
            <h5 className='fw-bold'>Register a new account</h5>
          </div>
  
          <div className='wrapper mt-3 card border'>
            <form onSubmit={signup}>
                <div className={`form-group mb-3 position-relative ${inputIndex===0 && 'focus'}`}>
                <span className='icon'><FaUserCircle /></span>
                <input type='text' className='form-control' placeholder='Enter Your Name' 
                onFocus={()=>focusInput(0)} onBlur={()=>setInputIndex(null)} autoFocus name='name'
                onChange={onChangeInput} />
  
              </div>

              <div className={`form-group mb-3 position-relative ${inputIndex===1 && 'focus'}`}>
                <span className='icon'><MdEmail /></span>
                <input type='text' className='form-control' placeholder='Enter Your Email' 
                onFocus={()=>focusInput(1)} onBlur={()=>setInputIndex(null)} name='email'
                onChange={onChangeInput}  />
  
              </div>

              <div className={`form-group mb-3 position-relative ${inputIndex===2 && 'focus'}`}>
                <span className='icon'><FaPhoneAlt /></span>
                <input type='text' className='form-control' placeholder='Enter Your Phone' 
                onFocus={()=>focusInput(2)} onBlur={()=>setInputIndex(null)} name='phone'
                onChange={onChangeInput}  />
  
              </div>
  
               <div className={`form-group mb-3 position-relative ${inputIndex===3 && 'focus'}`}>
                <span className='icon'><RiLockPasswordFill /></span>
                <input type={`${isShowPassword===true ? 'text' : 'password'}`} className='form-control' placeholder='Enter Your Password' 
                onFocus={()=>focusInput(3)} onBlur={()=>setInputIndex(null)} name='password'
                onChange={onChangeInput} />
  
                <span className='toggleShowPassword' onClick={()=>setIsShowPassword(!isShowPassword)}>
                  {
                    isShowPassword===true ? <IoMdEyeOff /> : <IoMdEye />
                  }
                  </span>
  
              </div>

               <div className={`form-group mb-3 position-relative ${inputIndex===4 && 'focus'}`}>
                <span className='icon'><IoShieldCheckmark /></span>
                <input type={`${isShowConfirmPassword===true ? 'text' : 'password'}`} className='form-control' placeholder='Confirm Your Password' 
                onFocus={()=>focusInput(4)} onBlur={()=>setInputIndex(null)} name='confirmPassword'
                onChange={onChangeInput} />
  
                <span className='toggleShowPassword' onClick={()=>setIsShowConfirmPassword(!isShowConfirmPassword)}>
                  {
                    isShowConfirmPassword===true ? <IoMdEyeOff /> : <IoMdEye />
                  }
                  </span>
  
              </div>
              <FormControlLabel  control={<Checkbox />} label="I agree to the all Terms & Conditions" />
              <div className='form-group'>
                <Button className='btn-blue  w-100 btn-big' type='submit'>{isLoading===true ? <CircularProgress color="inherit" className='loader' />: 'SIGNUP'}</Button>
              </div>
  
              <div className='form-group mt-4 w-100 text-center'>
                
                <div className='d-flex align-items-center justify-content-center or mt-3'>
                  <span className='line'></span>
                  <span className='txt'>or</span>
                  <span className='line'></span>
                </div>
  
                  <Button variant="outlined"  className='w-100 btn-big loginwithGoogle mt-4'><img src={google_icon} width="20px"/>&nbsp; Sign in with Google</Button>
  
              </div>
            </form>
            <span className='text-center d-block mt-3'> Have an account? <Link to={'/login'} className='link color'>Login</Link></span>
          </div>
  
          
  
        </div> 
            </div>
        </div>

        
      </section>
     </>
    )
}

export default SignUp
