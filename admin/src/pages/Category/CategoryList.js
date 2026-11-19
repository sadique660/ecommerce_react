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
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import CircularProgress from '@mui/material/CircularProgress';
import {MyContext} from '../../App';

        

    const CategoryList = () => {
    //const [anchorEl, setAnchorEl] = useState(null);
        const [showBy, setShowBy] = useState('');
        const [categoryBy, setCategoryBy] = useState('');
        const [brandBy, setBrandBy] = useState('');
        const [searchBy, setSearchBy] = useState('');
        const [openModal, setOpenModal] = useState(false);
        const [catData, setCatData] = useState([]);
        //const [editFields, setEditFields]= useState({});
        const [editId, setEditId] = useState(null);
        const [isLoading, setIsLoading]= useState(false)
        const [page, setPage] = useState(1);
        const [formFields, setFormFields] = useState({
            name:'',
            images:[],
            color:''
          })
        const context = useContext(MyContext);


       useEffect(()=>{
            context.setProgress(20);
            fetchDataFromApi('/api/category').then((res)=>{
                setCatData(res)
                 console.log(res);
                 context.setProgress(100);
            })
        }, []);
     
           const handleCloseModal = () => {
                setOpenModal(false)
            }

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

            const editCategory = (id)=>{
                    setFormFields({
                      name:'',
                      images:'',
                      color:''
                    })
                      setOpenModal(true)
                      setEditId(id);
                      fetchDataFromApi(`/api/category/${id}`).then((res)=>{
                      setFormFields({
                        name:res.name,
                        images:res.images,
                        color:res.color
                      });
                      
                    //console.log(res);
            })
            }

            const categoryEditFun = (e) => {
              e.preventDefault(); 
              try{
                  setIsLoading(true);
                  context.setProgress(20);
                    editData(`/api/category/${editId}`, formFields).then((res) =>{
                        fetchDataFromApi('/api/category').then((res) => {
                              setCatData(res);
                              setIsLoading(false);
                              setOpenModal(false)
                              context.setProgress(100);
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

             
       const deleteCategory = (id) => {
        context.setProgress(20);
        deleteData(`/api/category/${id}`).then(res => {
          fetchDataFromApi('/api/category').then((res) => {
                        setCatData(res)
                        context.setProgress(100);
                        context.setAlertBox({
                                  open:true,
                                  color:"success",
                                  msg:"Category Deleted Successfully !"
                                })
                    })

        })
       }     

        const handleChange = (event, value) =>{
              context.setProgress(20);
              fetchDataFromApi(`/api/category?page=${value}`).then((res) => {
                setCatData(res)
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
                    <Typography sx={{ color: 'text.primary' }}>Category List</Typography>
                  </Breadcrumbs>
                </span>
                <div className='add_category ml-auto d-flex align-items-center'>
                              <Link to='/category/add'><Button className='btn_addCategory btn-blue pl-4 pr-4'>Add Category</Button></Link>
                               </div>
               
                            
                 </div>
    
    
                <div className='card shadow border-0 p-3 mt-4'>
                            <h3 className='hd'>Best Selling Products</h3>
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
                                    <th>IMAGE</th>
                                    <th>COLOR</th>
                                    <th>ACTION</th>
                                    
                                  </tr>
                                </thead>
                                <tbody className='tbody'>
                                    {
                                        catData?.categoryList?.length!==0 && catData?.categoryList?.map((item, index)=>{
                                            return(


                                                <tr>
                                    <td>#{index+1}</td>
                                    <td>{item.name}</td>
                                    <td>
                                      <div className="d-flex align-items-center productBox ">
                                        <div className="imgWrapper">
                                          <div className="img1"><img src={item.images[0]} className="w-100" alt=''/></div>
                                        </div>
                                        
                                      </div>
                                    </td>
                                    
                                    <td>{item.color}</td>
                                   
                                   
                                    <td>
                                      <div className="actions d-flex align-items-center">
                                      
                                       
                                        <Link to={`/category/edit/${item.id}`}><Button className="success" color="success"><CiEdit/></Button></Link>
                                        <Button className="error" color="error" onClick={()=>deleteCategory(item.id)}><MdDeleteOutline/></Button>
                
                                      </div>
                                    </td>
                                  </tr>
                
                                            )
                                        })
                                    }
                                  
                                  
                
                                   
                
                                   
                                </tbody>
                              </table>
                              <div className="d-flex tableFooter">
                                <p>Showing <b>{catData?.page}</b> of <b>{catData?.categoryList?.length}</b> results</p>
                                <Pagination count={catData?.totalPages} color="primary" className="pagination" onChange={handleChange}/>
                              </div>
                            </div>
                
                        </div>

                         { /* modal starts */}
                <Dialog open={openModal} onClose={handleCloseModal}
                className='editModal'>
        <form >
        <DialogTitle>Edit Category</DialogTitle>
         <DialogContent>
          <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="name"
              label="Category Name"
              type="text"
              fullWidth
              variant="standard"
              value={formFields.name}
              onChange={changeInput}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              id="images"
              name="images"
              label="Category Image"
              type="text"
              fullWidth
              variant="standard"
               value={formFields.images}
               onChange={addImgUrl}

            />
            <TextField
              autoFocus
              required
              margin="dense"
              id="color"
              name="color"
              label="Color"
              type="text"
              fullWidth
              variant="standard"
               value={formFields.color}
               onChange={changeInput}
            />
         
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleCloseModal} className='btn btn-danger'  variant='outlined'>Cancel</Button>
          <Button type="button" variant='contained' onClick={categoryEditFun} >  
            {isLoading===true ? <CircularProgress color="inherit" className='loader' />: 'Submit'}
          </Button>
        </DialogActions>
         </form>
      </Dialog>

                </div>

              
      </>
  )
}

export default CategoryList
