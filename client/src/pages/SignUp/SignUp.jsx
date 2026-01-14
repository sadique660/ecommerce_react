import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../../App'
import logo from '../../assets/images/logo.jpg'
import pattern from '../../assets/images/pattern1.jpg'
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import Button from '@mui/material/Button';
import { Link, useNavigate } from 'react-router-dom';
import google_icon from '../../assets/images/google_iconF.png'
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import { postData } from '../../utils/Api';



const SignUp = () => {
    const context = useContext(MyContext);
    const history = useNavigate();
   
  const [inputIndex, setInputIndex] = useState(null);
  const [isShowPassword, setIsShowPassword] = useState(false)
  const [isLoading, setIsLoading]= useState(false)
  const [formFields, setFormFields] = useState({
    name:'',
    phone:'',
    email:'',
    password:''
    
  })


  const focusInput=((index)=>{
    setInputIndex(index)
  })
   useEffect(()=>{
        context.setIsHeaderFooterShow(false)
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
        
        setIsLoading(true);
        postData('/api/customer/signup', formFields).then((res)=>{
          setIsLoading(false);
          console.log(res);
          context.setAlertBox({
            open:true,
            color:"success",
            msg:"User Created Successfully !"
        });

        setTimeout(()=>{
          history("/signin");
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
    <img src={pattern} className='loginPattern' />
    <section className='section signup '>
      <div className='container'>
         <div className='box card p-3 shadow border-1 '>
            <div className='text-center'>
               <img className='logo mb-3 mt-3' src={logo} />
              </div>
              <form onSubmit={signup}>
               <h3 className='mb-3 mt-3 p-2'>Sign Up</h3>
               <div className='form-group1 p-2'>
                <div className='form-control1 mb-3'>
                    <div className='row'>
                        <div className='col-md-7'>
                        <TextField id="standard-basic" label="Name" variant="standard"  required name='name' onChange={onChangeInput}/>
                        </div>
                        <div className='col-md-5'>
                             <TextField id="standard-basic" label="Phone Number" variant="standard"  required name='phone' onChange={onChangeInput}/>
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
                    name='email' onChange={onChangeInput}/>
                </div>
                <div className='form-control1 mb-4'>
                 <TextField
                    id="standard-password-input"
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    variant="standard"
                    required
                    name='password' onChange={onChangeInput}/>
                </div>
                <div className='form-control1 mt-5'>
                  <Button variant="contained" className='signin' type='submit'>{isLoading===true ? <CircularProgress color="inherit" className='loader' />: 'Sign Up'}</Button>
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
