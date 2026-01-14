import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../App'
import logo from '../../assets/images/logo.jpg'
import pattern from '../../assets/images/pattern1.jpg'
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import google_icon from '../../assets/images/google_iconF.png'
import TextField from '@mui/material/TextField';





const SignUp = () => {
    const context = useContext(MyContext);
   
  const [inputIndex, setInputIndex] = useState(null);
  const [isShowPassword, setIsShowPassword] = useState(false)
  const focusInput=((index)=>{
    setInputIndex(index)
  })
   useEffect(()=>{
        context.setIsHeaderFooterShow(false)
    },[])
  
  return (
    <>
    <img src={pattern} className='loginPattern' />
    <section className='section signup '>
      <div className='container'>
         <div className='box card p-3 shadow border-1 '>
            <div className='text-center'>
               <img className='logo mb-3 mt-3' src={logo} />
              </div>
              <form>
               <h3 className='mb-3 mt-3 p-2'>Sign Up</h3>
               <div className='form-group1 p-2'>
                <div className='form-control1 mb-3'>
                    <div className='row'>
                        <div className='col-md-7'>
                        <TextField id="standard-basic" label="Name" variant="standard"  required/>
                        </div>
                        <div className='col-md-5'>
                             <TextField id="standard-basic" label="Phone Number" variant="standard"  required/>
                        </div>
                    </div>
                  
                  
                </div>
                <div className='form-control1 mb-3 '>
                 <TextField
                    id="standard-password-input"
                    label="Email"
                    type="email"
                    autoComplete="current-password"
                    variant="standard"
                    required
                    />
                </div>
                <div className='form-control1 mb-4'>
                 <TextField
                    id="standard-password-input"
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    variant="standard"
                    required
                    />
                </div>
                <div className='form-control1 mt-5'>
                  <Button variant="contained" className='signin'>Sign Up</Button>
                 <Link to='/'><Button variant="outlined" className='cancel' onClick={()=>context.setIsHeaderFooterShow(true)}> Cancel </Button></Link>
               </div>
               <div className='text-center mt-3 fs-16'>or</div>
                <div className='form-control1 mt-3'>
               <Button variant="outlined"><img src={google_icon} className='google_icon' />Sign with Google </Button>
               </div>

                </div>
                </form>
                <p className='mt-2 text-center'>Have an account ? <Link to='/signin'>Sign in Here</Link></p>
                

            
         </div>
      </div>
     
      </section>
    </>
  )
}

export default SignUp
