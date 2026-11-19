import React, { useContext, useState, useEffect } from 'react'
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import { FaCloudUploadAlt } from "react-icons/fa";
import CircularProgress from '@mui/material/CircularProgress';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../../App';
import { fetchDataFromApi, postData } from '../../utils/Api';


const SubCategoryUpload = () => {
  const [error_, setError] = useState(false)
  const [isLoading, setIsLoading]= useState(false)
  const [categoryVal, setCategoryVal] = useState('');
  const [catData, setCatData] = useState([]);
  const [formFields, setFormFields] = useState({
    category:'',
    subCatName:'',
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

   useEffect(()=>{
                context.setProgress(20);
                fetchDataFromApi('/api/category').then((res)=>{
                  setCatData(res);
                  context.setProgress(100);
                })
                
            }, []);

    const handleChangeCategory = (event) => {
    setCategoryVal(event.target.value);
    setFormFields(()=>({
      ...formFields,
     category:event.target.value
    }))
  };

  const addSubCategory = (e)=>{
    e.preventDefault();
    if(formFields.subCatName!=="" && formFields.category!==""  ){

      setIsLoading(true);
      postData('/api/subcategory/create', formFields).then(res=>{
        console.log(res);
        setIsLoading(false);
        history('/subcategory/list');
        context.setAlertBox({
        open:true,
        color:"success",
        msg:"Sub Category Added Successfully !"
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
                    <h3 className='hd d-flex align-items-center'>Sub Category Upload</h3>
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
             Sub Category
            </Link>
            <Typography sx={{ color: 'text.primary' }}>Sub Category Upload</Typography>
          </Breadcrumbs>
        </span>
                    
         </div>

        <form className='form' onSubmit={addSubCategory}>
         <div className='row'>
          <div className='col-sm-7'>
            <div className='card p-4'>
              {error_===true && <p className='text-danger'>Fields Cant be Blank</p>}
              <h5 className='mb-4'>Basic Information</h5>
              <div className='form-group'>
                <h6>CATEGORY NAME</h6>
                <FormControl size="small" className='w-100'>
                                  <Select
                          value={categoryVal}
                          onChange={handleChangeCategory}
                          displayEmpty
                          inputProps={{ 'aria-label': 'Without label' }}
                          className='w-100'
                        >
                          <MenuItem value="">
                            <em>None</em>
                          </MenuItem>
                          {
                            catData?.categoryList?.length!==0 && catData?.categoryList?.map((cat, index)=>{
                              
                              return(
                                <MenuItem value={cat.id} key={index}>{cat.name}</MenuItem>
                              )
                            })
                          }
                          
                          
                        </Select>
                        </FormControl>
              </div>

              

              

              <div className='form-group'>
                <h6>SUB CATEGORY NAME</h6>
               <input type='text' name='subCatName' onChange={changeInput}/>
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

export default SubCategoryUpload
