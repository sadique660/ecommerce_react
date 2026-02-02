import React, { useContext, useState } from 'react'
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import { FaCloudUploadAlt } from "react-icons/fa";
import {  postData } from '../../utils/Api';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../../App';


const CategoryUpload = () => {
  const [error_, setError] = useState(false)
  const [isLoading, setIsLoading]= useState(false)
  const [formFields, setFormFields] = useState({
    name:'',
    images:[],
    color:''
  })
  const history = useNavigate();
  const context = useContext(MyContext);
  
   

  const changeInput = (e) =>{
    setFormFields(()=>(
      {
        ...formFields,
        [e.target.name]:e.target.value
      }

    ))

  }

  const addImgUrl = (e) =>{
    const arr=[];
    arr.push(e.target.value);
    setFormFields(()=>(
      {
        ...formFields,
        [e.target.name]:arr
      }

    ))
  }

  const addCategory = (e)=>{
    e.preventDefault();
    if(formFields.name!=="" && formFields.images!=="" && formFields.color!==""  ){

      setIsLoading(true);
      postData('/api/category/create', formFields).then(res=>{
        console.log(res);
        setIsLoading(false);
        history('/category/list');
        context.setAlertBox({
        open:true,
        color:"success",
        msg:"Category Added Successfully !"
      })
    })
    }else{
      context.setAlertBox({
        open:true,
        color:"error",
        msg:"Plaese fill all the details !"
      })
      
      setError(true);
      
    }
    
  }
 
  
  return (
    <div className='right-content1 body'>
            <div className='card shadow border-0 p-3 mt-4 w-100 flex-row'>
                    <h3 className='hd d-flex align-items-center'>Category Upload</h3>
                    <span role="presentation"  className='ml-auto breadcrumb'>
            <Breadcrumbs aria-label="breadcrumb">
            <Link underline="hover" color="inherit" href="/">
              Dashboard
            </Link>
            <Link
              underline="hover"
              color="inherit"
              href="/material-ui/getting-started/installation/"
            >
              Category
            </Link>
            <Typography sx={{ color: 'text.primary' }}>Category Upload</Typography>
          </Breadcrumbs>
        </span>
                    
         </div>

        <form className='form' onSubmit={addCategory}>
         <div className='row'>
          <div className='col-sm-7'>
            <div className='card p-4'>
              {error_===true && <p className='text-danger'>Fields Cant be Blank</p>}
              <h5 className='mb-4'>Basic Information</h5>
              <div className='form-group'>
                <h6>CATEGORY NAME</h6>
                <input type='text' name='name' onChange={changeInput} />
              </div>

              

              <div className='form-group'>
                <h6>IMAGE URL</h6>
               <input type='text' name='images' onChange={addImgUrl} />
              </div>

              <div className='form-group'>
                <h6>COLOR</h6>
               <input type='text' name='color' onChange={changeInput}/>
              </div>

            <Button type='submit' className='btn-blue btn-big'>< FaCloudUploadAlt/>&nbsp; {isLoading===true ? <CircularProgress color="inherit" className='loader' />: 'PUBLISH & VIEW'}</Button>
            </div>

          </div>
          <div className='col-sm-5'>

          </div>

         </div>
         </form>
      
    </div>
  )
}

export default CategoryUpload
