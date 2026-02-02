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
import { postData } from '../../utils/Api';
import CircularProgress from '@mui/material/CircularProgress';




const Login = () => {
  const context = useContext(MyContext);
  const [inputIndex, setInputIndex] = useState(null);
  const [isShowPassword, setIsShowPassword] = useState(false)
  const [isLoading, setIsLoading]= useState(false)
  const [formFields, setFormFields] = useState({
        email:'',
        password:'',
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

    const signIn=(e)=>{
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
  postData('/api/user/signin', formFields).then((res) => {
    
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
      msg: "User Login Successfully !"
    });
    

    setTimeout(() => {
       //history("/dashboard");
       setIsLoading(false);
       window.location.href = "/dashboard";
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
    <section className='loginSection'>
      <div className='loginBox ml-100'>
        <div className='logo text-center'>
          <img src={logo_icon} width='60px'/>
          <h5 className='fw-bold'>Login to Shopstic</h5>
        </div>

        <div className='wrapper mt-3 card border'>
          <form onSubmit={signIn}>
            <div className={`form-group mb-3 position-relative ${inputIndex===0 && 'focus'}`}>
              <span className='icon'><MdEmail /></span>
              <input type='text' className='form-control' placeholder='Enter Your Email' 
              onFocus={()=>focusInput(0)} onBlur={()=>setInputIndex(null)} autoFocus name="email" onChange={onChangeInput} />

            </div>

             <div className={`form-group mb-3 position-relative ${inputIndex===1 && 'focus'}`}>
              <span className='icon'><RiLockPasswordFill /></span>
              <input type={`${isShowPassword===true ? 'text' : 'password'}`} className='form-control' placeholder='Enter Your Password' 
              onFocus={()=>focusInput(1)} onBlur={()=>setInputIndex(null)} name="password" onChange={onChangeInput} />

              <span className='toggleShowPassword' onClick={()=>setIsShowPassword(!isShowPassword)}>
                {
                  isShowPassword===true ? <IoMdEyeOff /> : <IoMdEye />
                }
                </span>

            </div>
            <div className='form-group'>
              <Button className='btn-blue  w-100 btn-big' type='submit'>{isLoading===true ? <CircularProgress color="inherit" className='loader' />: 'Sign In'}</Button>
            </div>

            <div className='form-group mt-4 w-100 text-center'>
              <Link to='/forgot_password' className='link  forgot_password '>FORGOT PASSWORD</Link>
              <div className='d-flex align-items-center justify-content-center or mt-3'>
                <span className='line'></span>
                <span className='txt'>or</span>
                <span className='line'></span>
              </div>

                <Button variant="outlined"  className='w-100 btn-big loginwithGoogle mt-4'><img src={google_icon} width="20px"/>&nbsp; Sign in with Google</Button>

            </div>
          </form>
        </div>

        <div className='wrapper mt-3 card border footer p-3'>
          <span className='text-center'>Dont have an account? <Link to={'/signUp'} className='link color'>Register</Link></span>

        </div>

      </div>
    </section>
   </>
  )
}

export default Login