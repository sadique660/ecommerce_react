import React, { useContext, useState, useEffect } from 'react'
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link, useParams } from "react-router-dom";
import Button from '@mui/material/Button';
import { FaCloudUploadAlt } from "react-icons/fa";
import {  postData } from '../../utils/Api';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../../App';
import { deleteData, editData, fetchDataFromApi } from '../../utils/Api';



const CategoryEdit = () => {
  const [error_, setError] = useState(false)
  const [isLoading, setIsLoading]= useState(false)
  const [catData, setCatData] = useState([]);
  const [formFields, setFormFields] = useState({
    name:'',
    images:[],
    color:''
  })
  const history = useNavigate();
  const context = useContext(MyContext);
  let {id} = useParams();
  
    useEffect(()=>{
            context.setProgress(20);
            fetchDataFromApi(`/api/category/${id}`).then((res)=>{
                setCatData(res)
                console.log(res);
                setFormFields({
                  name:res.name,
                  color:res.color,
                  images:res.images
                })
                 
                 context.setProgress(100);
            })
        }, []);

  

  

 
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

   const categoryEditFun = (e) => {
              e.preventDefault(); 
              try{
                  setIsLoading(true);
                  context.setProgress(20);
                    editData(`/api/category/${id}`, formFields).then((res) =>{
                        fetchDataFromApi('/api/category').then((res) => {
                              setCatData(res);
                              setIsLoading(false);
                              context.setProgress(100);
                               history('/category/list');
                              context.setAlertBox({
                                  open:true,
                                  color:"success",
                                  msg:"Category Updated Successfully !"
                                })
                              
                        }) 
                    })

              }catch(error){
                console.log(error)
               }
                
                
            }
 
  
  return (
    <div className='right-content1 body'>
            <div className='card shadow border-0 p-3 mt-4 w-100 flex-row'>
                    <h3 className='hd d-flex align-items-center'>Edit Category</h3>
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
            <Typography sx={{ color: 'text.primary' }}>Category Edit</Typography>
          </Breadcrumbs>
        </span>
                    
         </div>

        <form className='form' onSubmit={categoryEditFun}>
         <div className='row'>
          <div className='col-sm-7'>
            <div className='card p-4'>
              {error_===true && <p className='text-danger'>Fields Cant be Blank</p>}
              <h5 className='mb-4'>Basic Information</h5>
              <div className='form-group'>
                <h6>CATEGORY NAME</h6>
                <input type='text' name='name' value={formFields.name} onChange={changeInput}  />
              </div>

              


              <div className='form-group'>
                <h6>IMAGE URL</h6>
               <input type='text' name='images' value={formFields.images} onChange={addImgUrl} />
              </div>

              <div className='form-group'>
                <h6>COLOR</h6>
               <input type='text' name='color' value={formFields.color} onChange={changeInput} />
              </div>

            <Button type='submit' className='btn-blue btn-big'>< FaCloudUploadAlt/>&nbsp; {isLoading===true ? <CircularProgress color="inherit" className='loader' />: 'UPDATE & VIEW'}</Button>
            </div>

          </div>
          <div className='col-sm-5'>

          </div>

         </div>
         </form>
      
    </div>
  )
}

export default CategoryEdit
