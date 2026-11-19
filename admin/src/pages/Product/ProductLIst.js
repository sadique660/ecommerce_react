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
import { IoEyeOutline } from "react-icons/io5";
import Rating from '@mui/material/Rating';
import {MyContext} from '../../App.js';


        

    const ProductLIst = () => {
    //const [anchorEl, setAnchorEl] = useState(null);
    const [categoryVal, setCategoryVal] = useState('');
        const [showBy, setShowBy] = useState('');
        const [categoryBy, setCategoryBy] = useState('');
        const [brandBy, setBrandBy] = useState('');
        const [searchBy, setSearchBy] = useState('');
        const [openModal, setOpenModal] = useState(false);
        const [productData, setProductData] = useState([]);
        //const [editFields, setEditFields]= useState({});
        const [editId, setEditId] = useState(null);
         const [catData, setCatData] = useState([]);
        const [isLoading, setIsLoading]= useState(false)
        const [page, setPage] = useState(1);
        const [formFields, setFormFields] = useState({
            name:'',
            description:'',
            images:[],
            brand:'',
            price:'',
            discountPrice:'',
            category:'',
            countInStock:'',
            rating:'',
            isFeatured:''

            
          })
          
const context = useContext(MyContext);
const vendorId = context.user?.userId;

useEffect(() => {
    console.log("vendorId:", vendorId);

    if (!vendorId) return;

    context.setProgress(20);

    fetchDataFromApi(`/api/products/${vendorId}`).then((res) => {
        setProductData(res);
        console.log(res);
        context.setProgress(100);
    });

    fetchDataFromApi('/api/category').then((res) => {
        setCatData(res);
    });

}, [vendorId]); // ✅ dependency added


    const handleChangeCategory = (event) => {
    setCategoryVal(event.target.value);
    setFormFields(()=>({
      ...formFields,
     category:event.target.value
    }))
  };

        {/*
     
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

       

       
               const editProduct = (id)=>{
                    setFormFields({
                      name:'',
                      images:'',
                      color:''
                    })
                      setOpenModal(true)
                      setEditId(id);
                      fetchDataFromApi(`/api/products/${id}`).then((res)=>{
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
        */ }  

        const handleChange = (event, value) =>{
              context.setProgress(20);
              fetchDataFromApi(`/api/products?page=${value}`).then((res) => {
                setProductData(res)
                context.setProgress(100);
                console.log(res);
              })

        }     
               

               const deleteProduct = (id) => {
                       context.setProgress(20);
                       deleteData(`/api/products/${id}`).then(res => {
                         fetchDataFromApi('/api/products').then((res) => {
                                       setProductData(res)
                                       context.setProgress(100);
                                       context.setAlertBox({
                                                 open:true,
                                                 color:"success",
                                                 msg:"Product Deleted Successfully !"
                                               })
                                   })
               
                       })
                      }     
               
          
  return (
    <>
    <div className="right-content1 body">
        <div className='card shadow border-0 p-3 mt-4 w-100 flex-row'>
                            <h3 className='hd d-flex align-items-center'>Product List</h3>
                            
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
                      Products
                    </Link>
                    <Typography sx={{ color: 'text.primary' }}>Product List</Typography>
                  </Breadcrumbs>
                </span>
                <div className='add_category ml-auto d-flex align-items-center'>
                              <Link to='/product/upload'><Button className='btn_addCategory btn-blue pl-4 pr-4'>Add Product</Button></Link>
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
                                        <th>PRODUCT</th>
                                        <th>CATEGORY</th>
                                        <th>SUB CATEGORY</th>
                                        <th>BRAND</th>
                                        <th>PRICE</th>
                                        <th>STOCK</th>
                                        <th>RATING</th>
                                        <th>IS FEATURED</th>
                                        <th>SALES</th>
                                        <th>ACTION</th>
                                    
                                  </tr>
                                </thead>
                                <tbody className='tbody'>
                                    {
                                        productData?.productList?.length!==0 && productData?.productList?.map((item, index)=>{
                                            return(


                                    <tr>
                                        <td>{index+1}</td>
                                            <td>
                                                <div className="d-flex align-items-center productBox ">
                                                <div className="imgWrapper">
                                                    <div className="img1"><img src={item.images[0]} className="w-100"/></div>
                                                </div>
                                                <div className="info">
                                                    <h6>{item.name}</h6>
                                                    <p>{item.description}</p>
                                                    {Array.isArray(item.variants) && item.variants.length > 0 && (
                                                      <small className="d-block text-muted">
                                                        Options: {item.variants.map((option, optionIndex) => (
                                                          <span key={option._id || `${option.label}-${optionIndex}`}>
                                                            {option.label}{option.isDefault || (!item.variants.some((variant) => variant.isDefault) && optionIndex === 0) ? ' (default)' : ''} - Rs.{Number(option.discountPrice) > 0 ? option.discountPrice : option.price}{optionIndex < item.variants.length - 1 ? ' | ' : ''}
                                                          </span>
                                                        ))}
                                                      </small>
                                                    )}
                                                </div>
                                                </div>
                                            </td>
                                            <td>{item.category.name}</td>
                                            <td>{item.subCat.subCatName}</td>
                                            <td>{item.brand}</td>
                                            <td>
                                                <del className="oldPrice">Rs.{item.price}</del>
                                                <span className="newPrice text-danger">Rs.{item.discountPrice}</span>
                                            </td>
                                            <td>{item.countInStock}</td>
                                            <td>
                                                <Rating name="read-only" precision={0.5} value={item.rating} readOnly />
                                            </td>
                                            <td>{item.isFeatured}</td>
                                            <td>Rs. 45k</td>
                                            <td>
                                                <div className="actions d-flex align-items-center">
                                                
                                                <Link to={`/product/details/${item.id}`}> <Button className="secondary" color="secondary"><IoEyeOutline/></Button></Link>
                                                <Link to={`/product/edit/${item.id}`}><Button className="success" color="success"><CiEdit/></Button></Link>
                                                <Button className="error" color="error" onClick={()=>deleteProduct(item.id)}><MdDeleteOutline/></Button>
                        
                                                </div>
                                            </td>                              
                                    </tr>
                
                                            )
                                        })
                                    }
                                  
                                  
                
                                   
                
                                   
                                </tbody>
                              </table>
                              <div className="d-flex tableFooter">
                                <p>Showing <b>{productData?.page}</b> of <b>{productData?.productList?.length}</b> results</p>
                                
                                <Pagination count={productData?.totalPages} color="primary" className="pagination" onChange={handleChange}/>
                              </div>
                            </div>
                
                        </div>

                         { /* modal starts */}
                {/*<Dialog open={openModal} onClose={handleCloseModal}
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
      </Dialog> */}

                </div>

              
      </>
  )
}

export default ProductLIst
