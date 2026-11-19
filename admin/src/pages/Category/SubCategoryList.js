import React, { useEffect, useContext } from 'react'
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import { useState } from "react";
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import Pagination from '@mui/material/Pagination';
import { Link } from "react-router-dom";
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { deleteData, editData, fetchDataFromApi } from '../../utils/Api';
import {MyContext} from '../../App';

        

    const SubCategoryList = () => {
    //const [anchorEl, setAnchorEl] = useState(null);
        const [showBy, setShowBy] = useState('');
        const [categoryBy, setCategoryBy] = useState('');
        const [brandBy, setBrandBy] = useState('');
        const [searchBy, setSearchBy] = useState('');
        
        const [subCatData, setSubCatData] = useState([]);
        //const [editFields, setEditFields]= useState({});
        const [editId, setEditId] = useState(null);
        const [isLoading, setIsLoading]= useState(false)
        const [page, setPage] = useState(1);
        const [formFields, setFormFields] = useState({
            
            category:'',
            subCatName:''
          })
        const context = useContext(MyContext);


       useEffect(()=>{
            context.setProgress(20);
            fetchDataFromApi('/api/subcategory').then((res)=>{
                setSubCatData(res)
                 console.log(res);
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

            

           

            const categoryEditFun = (e) => {
              e.preventDefault(); 
              try{
                  setIsLoading(true);
                  context.setProgress(20);
                    editData(`/api/subcategory/${editId}`, formFields).then((res) =>{
                        fetchDataFromApi('/api/subcategory').then((res) => {
                              setSubCatData(res);
                              setIsLoading(false);
                              
                              context.setProgress(100);
                              context.setAlertBox({
                                  open:true,
                                  color:"success",
                                  msg:"Sub Category Updated Successfully !"
                                })
                              
                        }) 
                    })

              }catch(error){
                console.log(error)
               }
                
                
            }

             
       const deleteSubCategory = (id) => {
        context.setProgress(20);
        deleteData(`/api/subcategory/${id}`).then(res => {
          fetchDataFromApi('/api/subcategory').then((res) => {
                        setSubCatData(res)
                        context.setProgress(100);
                        context.setAlertBox({
                                  open:true,
                                  color:"success",
                                  msg:"Sub Category Deleted Successfully !"
                                })
                    })

        })
       }     

        const handleChange = (event, value) =>{
              context.setProgress(20);
              fetchDataFromApi(`/api/subcategory?page=${value}`).then((res) => {
                setSubCatData(res)
                context.setProgress(100);
                console.log(res);
              })

        }      
          
  return (
    <>
    <div className="right-content1 body">
        <div className='card shadow border-0 p-3 mt-4 w-100 flex-row'>
                            <h3 className='hd d-flex align-items-center'>Category List</h3>
                            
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
                    <Typography sx={{ color: 'text.primary' }}>Sub Category List</Typography>
                  </Breadcrumbs>
                </span>
                <div className='add_category ml-auto d-flex align-items-center'>
                              <Link to='/subcategory/add'><Button className='btn_addCategory btn-blue pl-4 pr-4'>Add SubCategory</Button></Link>
                               </div>
               
                            
                 </div>
    
    
                <div className='card shadow border-0 p-3 mt-4'>
                            <h3 className='hd'></h3>
                            <div className='row cardFilters mt-3'>
                                <div className='col-md-3'>
                                    <h6>SHOW BY </h6>
                                    <FormControl  size="small" className="w-100">
                                    <Select
                                      value={showBy}
                                      onChange={(e)=>setShowBy(e.target.value)}
                                      className="w-100"
                                      displayEmpty
                                      inputProps={{ 'aria-label': 'Without label' }}
                                    >
                                      <MenuItem value="">
                            <em>None</em>
                                  </MenuItem>
                                  <MenuItem value={10}>Ten</MenuItem>
                                  <MenuItem value={20}>Twenty</MenuItem>
                                  <MenuItem value={30}>Thirty</MenuItem>
                                    </Select>
                                    </FormControl>
                                </div>
                                 <div className='col-md-3'>
                                    <h6>CATEGORY BY </h6>
                                    <FormControl  size="small" className="w-100">
                                    <Select
                                      value={categoryBy}
                                      onChange={(e)=>setCategoryBy(e.target.value)}
                                      className="w-100"
                                      displayEmpty
                                      inputProps={{ 'aria-label': 'Without label' }}
                                    >
                                      <MenuItem value="">
                            <em>None</em>
                                  </MenuItem>
                                  <MenuItem value={10}>Ten</MenuItem>
                                  <MenuItem value={20}>Twenty</MenuItem>
                                  <MenuItem value={30}>Thirty</MenuItem>
                                    </Select>
                                    </FormControl>
                                </div>
                                 <div className='col-md-3'>
                                    <h6>BRAND BY </h6>
                                    <FormControl  size="small" className="w-100">
                                    <Select
                                      value={brandBy}
                                      onChange={(e)=>setBrandBy(e.target.value)}
                                      className="w-100"
                                      displayEmpty
                                      inputProps={{ 'aria-label': 'Without label' }}
                                    >
                                      <MenuItem value="">
                            <em>None</em>
                                  </MenuItem>
                                  <MenuItem value={10}>Ten</MenuItem>
                                  <MenuItem value={20}>Twenty</MenuItem>
                                  <MenuItem value={30}>Thirty</MenuItem>
                                    </Select>
                                    </FormControl>
                                </div>
                                 <div className='col-md-3'>
                                    <h6>SEARCH BY</h6>
                                    <FormControl  size="small" className="w-100">
                                    <Select
                                      value={searchBy}
                                      onChange={(e)=>setSearchBy(e.target.value)}
                                      className="w-100"
                                      displayEmpty
                                      inputProps={{ 'aria-label': 'Without label' }}
                                    >
                                      <MenuItem value="">
                            <em>None</em>
                                  </MenuItem>
                                  <MenuItem value={10}>Ten</MenuItem>
                                  <MenuItem value={20}>Twenty</MenuItem>
                                  <MenuItem value={30}>Thirty</MenuItem>
                                    </Select>
                                    </FormControl>
                                </div>
                            </div>
                
                            <div className="table-responsive w-100 p-3 mt-0">
                              <table className="table table-bordered w-100 v-align">
                                <thead className="thead-dark">
                                  <tr>
                                    <th>UID</th>
                                    <th>CATEGORY</th>
                                    <th>SUB CATEGORY</th>
                                    <th>ACTION</th>
                                    
                                  </tr>
                                </thead>
                                <tbody className='tbody'>
                                    {
                                        subCatData?.subcategoryList?.length!==0 && subCatData?.subcategoryList?.map((item, index)=>{
                                            return(


                                                <tr>
                                    <td>{index+1}</td>
                                    <td>{item.category.name}</td>
                                    <td><td>{item.subCatName}</td></td>
                                    
                                    
                                   
                                   
                                    <td>
                                      <div className="actions d-flex align-items-center">
                                      
                                       
                                        <Link to={`/subcategory/edit/${item.id}`}><Button className="success" color="success"><CiEdit/></Button></Link>
                                        <Button className="error" color="error" onClick={()=>deleteSubCategory(item.id)}><MdDeleteOutline/></Button>
                
                                      </div>
                                    </td>
                                  </tr>
                
                                            )
                                        })
                                    }
                                  
                                  
                
                                   
                
                                   
                                </tbody>
                              </table>
                              <div className="d-flex tableFooter">
                                <p>Showing <b>{subCatData?.page}</b> of <b>{subCatData?.subcategoryList?.length}</b> results</p>
                                <Pagination count={subCatData?.totalPages} color="primary" className="pagination" onChange={handleChange}/>
                              </div>
                            </div>
                
                        </div>

                         { /* modal starts */}
                
                </div>

              
      </>
  )
}

export default SubCategoryList
