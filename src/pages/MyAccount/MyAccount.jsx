import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './MyAccount.css';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { IoMdCloudUpload } from "react-icons/io";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { editData, fetchDataFromApi } from '../../utils/Api';
import { MyContext } from '../../App';
import { NavItem } from 'react-bootstrap';


function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const MyAccount = () => {
     const [isLogin, setisLogin] = useState(false);
     const [value, setValue] = useState(0);
     const [isLoading, setIsLoading]= useState(false)
     const [custData, setCustData] = useState([]);
     const [addressData, setAddressData] = useState([]);
     const [formFields, setFormFields] = useState({
      name:'',
      email:'',
      phone:'',
      images:[],
     });

     const [fields, setFields] = useState({
      oldPassword:'',
      newPassword:'',
      confirmPassword:'',
     });
     

    const formDdata = new FormData();
    const user = JSON.parse(localStorage.getItem("user"))
    const userId = user?.userId;
    const history = useNavigate();
    const context = useContext(MyContext);
    
     useEffect(()=>{
        window.scrollTo(0,0);
              const token = localStorage.getItem("token");
              if(token!==null && token!==""){
                setisLogin(true);
                //const userData = JSON.parse(localStorage.getItem("user"));
                //setUser(userData);
    
                }else{
                  setisLogin(false);
                  history('/signin');
    
                }
          
          
    
    },[])

     useEffect(()=>{
            
            fetchDataFromApi(`/api/customer/${userId}`).then((res)=>{
                setCustData(res)
                console.log(res);
                setFormFields({
                  name:res.name,
                  email:res.email,
                  phone:res.phone,
                  //images:res.images,
                  password:fields.password,
                })
                
            })
         }, []);

         useEffect(()=>{
            fetchDataFromApi(`/api/address/${userId}`).then((res)=>{
            setAddressData(res);
            console.log("dekho zrara", res);
          })
         },[])

        const changeInput = (e) =>{
                setFormFields(()=>(
                  {
                    ...formFields,
                    [e.target.name]:e.target.value
                  }
                ))
            }
            const changeInput2 = (e) =>{
                setFields(()=>(
                  {
                    ...fields,
                    [e.target.name]:e.target.value
                  }
                ))
            }

    const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const profileEditFun = (e) => {
              e.preventDefault(); 
              try{
                
                  setIsLoading(true);
                  context.setProgress(20);
                    editData(`/api/customer/${userId}`, formFields).then((res) =>{
                      console.log("AAJ EDIT Ho RAHA",res)
                        fetchDataFromApi(`/api/customer/${userId}`).then((res) => {
                              setCustData(res);
                              setIsLoading(false);
                             
                              //context.setProgress(100);
                              // history('/catego');
                              context.setAlertBox({
                                  open:true,
                                  color:"success",
                                  msg:"User Updated Successfully !"
                                })
                              
                        }) 
                    })

              }catch(error){
                console.log(error)
               }
                
                
            }
  const changePassword = async (e) => {
  e.preventDefault();

  const { oldPassword, newPassword, confirmPassword } = fields;

  // Empty check
  if (!oldPassword || !newPassword || !confirmPassword) {
    return context.setAlertBox({
      open: true,
      color: "error",
      msg: "Please fill all fields!",
    });
  }

  // Match check
  if (newPassword !== confirmPassword) {
    return context.setAlertBox({
      open: true,
      color: "error",
      msg: "New password and confirm password do not match!",
    });
  }

  const user = JSON.parse(localStorage.getItem("user"));

  const data = {
    password: oldPassword,   // current password
    newPas: newPassword,     // MUST match backend key
  };

  try {
    const res = await editData(
      `/api/customer/changePassword/${user.userId}`,
      data
    );

    context.setAlertBox({
      open: true,
      color: "success",
      msg: "Password changed successfully!",
    });

  } catch (error) {
    context.setAlertBox({
      open: true,
      color: "error",
      msg: error?.response?.data?.msg || "Something went wrong",
    });
  }
};

           
    
  return (
   <section className='section myAccountPage'>
    <div className='container'>
        <h3 className='hd'>My Account</h3>

         <Box sx={{ width: '100%' }} className='myAccBox card shadow'>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Edit Profile" {...a11yProps(0)} />
          <Tab label="Change Password" {...a11yProps(1)} />
          <Tab label="Address" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
      <form onSubmit={profileEditFun}>
       <div className='row'>
        <div className='col-md-4'>
            <div className='userImage'>
                <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsynwv-5qtogtOwJbIjaPFJUmHpzhxgqIAug&s'/>
                <div className='overlay d-flex align-items-center justify-content-center'>
                    <IoMdCloudUpload/>
                    <input type='file'/>
                </div>
            </div>
        </div>
      

       <div className='col-md-8'>
        <div className='row'>
            <div className='col-md-6'>
                <div className='form-group'>
                     <TextField  label="Name" variant="outlined" size="small" name='name' value={formFields.name} onChange={changeInput} />
                </div>
            </div>

            <div className='col-md-6'>
                <div className='form-group'>
                     <TextField  label="Email" variant="outlined" disabled size="small" name='email' value={formFields.email} onChange={changeInput} />
                </div>
            </div>

            <div className='col-md-6'>
                <div className='form-group'>
                     <TextField  label="Phone" variant="outlined" size="small" name='phone' value={formFields.phone} onChange={changeInput} />
                </div>
            </div>

            
        </div>
        <div className='col-md-6'>
                <div className='form-group'>
                      <Button type='submit' className='btn_save' variant="contained" size="large">Save</Button>
                </div>
            </div>
       </div>
        </div>
       </form>
      </CustomTabPanel>
      
      <CustomTabPanel value={value} index={1}>
      <form onSubmit={changePassword}>
       <div className='row'>
       <div className='col-md-12'>
        <div className='row'>
            <div className='col-md-4'>
                <div className='form-group'>
                     <TextField  label="Old Password" variant="outlined" size="small" name="oldPassword" onChange={changeInput2} />
                </div>
            </div>

            <div className='col-md-4'>
                <div className='form-group'>
                     <TextField  label="New Password" variant="outlined"  size="small" name="newPassword" onChange={changeInput2} />
                </div>
            </div>

            <div className='col-md-4'>
                <div className='form-group'>
                     <TextField  label="Confirm Password" variant="outlined" size="small" name="confirmPassword" onChange={changeInput2} />
                </div>
            </div>

            
        </div>
        <div className='col-md-6'>
                <div className='form-group'>
                      <Button type='submit' className='btn_save' variant="contained" size="large">Save</Button>
                </div>
            </div>
       </div>
        </div>
       </form>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <form >
       <div className='row'>
       <div className='col-md-12'>
        <div className='row'>
          <div className='col-md-4'>
            <div className='form-group'>
                <TextField  label="Contact Person Name" variant="outlined" value={addressData.fullName}  size="small" name="newPassword" onChange={changeInput2} />
              </div>
          </div>
          <div className='col-md-4'>
            <div className='form-group'>
                <TextField  label="Address Line 1" variant="outlined" value={addressData.addressLine1}  size="small" name="newPassword" onChange={changeInput2} />
              </div>
          </div>
          <div className='col-md-4'>
            <div className='form-group'>
                <TextField  label="Address Line 2" variant="outlined" value={addressData.addressLine2}  size="small" name="newPassword" onChange={changeInput2} />
              </div>
          </div>
            
          </div>

          <div className='row'>
          <div className='col-md-4'>
            <div className='form-group'>
                <TextField  label="City" variant="outlined" value={addressData.city}  size="small" name="newPassword" onChange={changeInput2} />
              </div>
          </div>
          <div className='col-md-4'>
            <div className='form-group'>
                <TextField  label="PIN Code" variant="outlined" value={addressData.pincode}  size="small" name="newPassword" onChange={changeInput2} />
              </div>
          </div>
          <div className='col-md-4'>
            <div className='form-group'>
                <TextField  label="State" variant="outlined" value={addressData.state}  size="small" name="newPassword" onChange={changeInput2} />
              </div>
          </div>
          
         <div className='col-md-4'>
            <div className='form-group'>
                <TextField  label="Country" variant="outlined" value={addressData.country}  size="small" name="newPassword" onChange={changeInput2} />
              </div>
          </div>
            
          </div>
           
        </div>
       </div>
        
       </form>
      </CustomTabPanel>
    </Box>

    </div>

   </section>
  )
}

export default MyAccount
