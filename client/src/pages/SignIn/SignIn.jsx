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
import CircularProgress from '@mui/material/CircularProgress';
import { postData } from '../../utils/Api';
import './SignIn.css';


const SignIn = () => {
  const context = useContext(MyContext);
  
  const [isLoading, setIsLoading]= useState(false) 
  const [inputIndex, setInputIndex] = useState(null);
  const [isShowPassword, setIsShowPassword] = useState(false)
  const [formFields, setFormFields] = useState({
        email:'',
        password:'',
        isAdmin:false
      });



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

    const signin=(e)=>{
          e.preventDefault();
          
            if(formFields.email==='')
            {
                context.setAlertBox({
                open:true,
                color:"error",
                msg:"Email cant be blank !"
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
            /*
            postData('/api/user/signin', formFields).then((res)=>{
              try{
                console.log("Login data --", res);
                setIsLoading(false);
                    //console.log(formFields);
                    context.setAlertBox({
                      open:true,
                      color:"success",
                      msg:"User Login Successfully !"
                  });
    
                setTimeout(()=>{
                   //history("/dashboard");
                   //context.setisRemoveSidebarAndHeader(false);
                 }, 2000)

            }catch(error){
                console.log(error);
              }
              
              
            })
              */
  setIsLoading(true);
  postData('/api/customer/signin', formFields).then((res) => {
    
    console.log("Login data --", res);
    localStorage.setItem("token", res.token);
    const user = {
      name:res.user?.name,
      email:res.user?.email,
      userId:res.user?.id
    };
    localStorage.setItem("user",JSON.stringify(user));

    context.setUser({
      name:res.user?.name,
      email:res.user?.email,

    })
    

    context.setAlertBox({
      open: true,
      color: "success",
      msg: "Login Successfully !"
    });
    

    setTimeout(() => {
       //history("/dashboard");
       setIsLoading(false);
       window.location.href = "/";
       context.setisRemoveSidebarAndHeader(false);
    }, 2000);
    
  })
  .catch((err) => {
    console.error("ERROR from postData:", err);
    setIsLoading(false);

    context.setAlertBox({
      open: true,
      color: "error",
      msg: err.message && "Invalid Credentials"
    });
  });

}

  
  return (
    <>
    <img src={pattern} className='loginPattern' />
   <section className="section loginSection">
      <div className='container'>
         <div className="box card p-3 shadow border-1 loginBox">

            <div className='text-center'>
               <img className='logo mb-3 mt-3' src={logo} />
              </div>
              <form onSubmit={signin}> 
               <h3 className='mb-3 mt-3 p-2'>Sign In</h3>
               <div className='form-group1 p-2'>
                <div className='form-control1 mb-3'>
                  <TextField id="standard-basic" label="Email Id" variant="standard"  required name="email" onChange={onChangeInput}/>
                </div>
                <div className='form-control1 '>
                 <TextField
                    id="standard-password-input"
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    variant="standard"
                    required
                    name="password" onChange={onChangeInput}/>
                </div>
                <Link to='/forgotpassword' className='forgotpassword'><p className='mt-3'>Forgot Password ?</p></Link>
                <div className='form-control1 mt-4'>
                  <Button variant="contained" className='signin' type='submit'>Sign In</Button>
                 <Link to='/'><Button variant="outlined" className='cancel' onClick={()=>context.setIsHeaderFooterShow(true)}> Cancel </Button></Link>
               </div>
               <div className='text-center mt-3 fs-16'>or</div>
                <div className='form-control1 mt-3'>
               <Button variant="outlined"><img src={google_icon} className='google_icon' />Sign with Google </Button>
               </div>

                </div>
                </form>
                <p className='mt-4 text-center'>Dont have an account ? <Link to='/signup'>Registere Here</Link></p>
                

            
         </div>
      </div>
     
      </section>
    </>
  )
}

export default SignIn
