import React, { useContext, useEffect, useState } from 'react'
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import { Link, useParams } from "react-router-dom";
import { fetchDataFromApi } from '../../utils/Api';
import {MyContext} from '../../App.js';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Pagination from '@mui/material/Pagination';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';




const Orders = () => {

    const context = useContext(MyContext);
   const vendorId = context.user?.userId;

  const [order, setOrder] = useState([]);
  const [showBy, setShowBy] = useState('');
  const [productData, setProductData] = useState([]);
  const [categoryVal, setCategoryVal] = useState('');
  const [brandBy, setBrandBy] = useState('');
  const [searchBy, setSearchBy] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [catData, setCatData] = useState([]);
  const [formFields, setFormFields] = useState({});
  const [loading, setLoading] = useState(true);
  const [paymentId, setPaymentId] = useState(null);

  
    const [page, setPage] = useState(1);
    const [open, setOpen] = useState(false);
    const [product, setProduct] = useState([]);

   //const { paymentId } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  
    if (!vendorId) return;
  
    const fetchOrders = async () => {
      try {
        const res = await fetchDataFromApi(`/api/order/vendor/${vendorId}/products`);
        setOrder(res);
        console.log("order data", res);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      }
    };
  
    fetchOrders();
  }, [vendorId]);

   const handleChange = (event, value) =>{
                context.setProgress(20);
                fetchDataFromApi(`/api/products?page=${value}`).then((res) => {
                  setProductData(res)
                  context.setProgress(100);
                  console.log(res);
                })
  
          }   
        
    const handleChangeCategory = (event) => {
    setCategoryVal(event.target.value);
    setFormFields(()=>({
      ...formFields,
     category:event.target.value
    }))
  };

  const showProducts = (id) => {
  setPaymentId(id); // triggers useEffect
  alert(id);
};
/*
useEffect(() => {
    if (!vendorId || !paymentId) return;

    const fetchOrder = async () => {
      try {
        setLoading(true);
        const res = await fetchDataFromApi(
          `/api/order/vendor/${vendorId}/payment/${paymentId}`
        );
        setOrder(res);
      } catch (error) {
        console.error("Failed to fetch payment details", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [vendorId, paymentId]);
*/

     const handleClose = () => {
      setOpen(false);
    };  

  
  
  return (
    <>
    <div className='right-content1 body'>
            <div className='card shadow border-0 p-3 mt-4 w-100 flex-row'>
                    <h3 className='hd d-flex align-items-center'>Orders  List</h3>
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
              Orders
            </Link>
            <Typography sx={{ color: 'text.primary' }}>Orders List</Typography>
          </Breadcrumbs>
        </span>
                    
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
                                   <th>Product ID</th>
                                    <th>User Name</th>
                                    <th>Products</th>
                                    <th>Phone</th>
                                    <th>Payment</th>
                                    <th>Address</th>
                                    <th>PIN</th>
                                    <th>Total</th>
                                    <th>Email</th>
                                    <th>Order Status</th>
                                    <th>Date</th>
                                    
                                  </tr>
                                </thead>
                                <tbody className='tbody'>
                                    {
                                        order?.length!==0 && order?.map((item, index)=>{
                                            return(


                                   <tr>
                                      <td><span className='text_blue'>{item.paymentId}</span></td>
                                      <td>{item.name}</td>
                                      <td>
                                        <Link to={`/order/orderdetails/${item?.paymentId}`}><Button className="success" color="success" variant='outlined'>View Products</Button></Link>
                                        </td>
                                      <td>{item.phoneNumber}</td>
                                      <td>
                                      <span className="badge bg-success">Paid</span>
                                      </td>
                                      <td>{item.address}</td>
                                      <td>{item.pincode}</td>
                                      <td className="fw-bold">₹{item.amount}</td>
                                      <td>{item.email}</td>
                                      <td>{ item?.status==="pending" ? 
                                        <span className="badge bg-danger">Pending</span>:
                                        <span className="badge bg-success">{item.status}</span>
                                        }
                                      </td>
                                      <td>{item.date}</td>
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

    </div>
    <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="lg"
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">
              {"Product Details"}
            </DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
    
          <div className="table-responsive w-100 mt-0">
            <table className='w-100 mt-4 mb-0' >
               <thead className="thead-dark">
                <tr className="header-tr text-center">
                    <th className="header_th" style={{ width: "220px" }}>Product</th>
                    <th className="header_th" style={{ width: "100px" }}>Unit Price</th>
                    <th className="header_th" style={{ width: "120px" }}>Quantity</th>
                    <th className="header_th" style={{ width: "100px" }}>Sub Total</th>
                    
                </tr>
            </thead>
            </table>
            </div>
            <div className="table-responsive w-100 mt-0">
            <table className="table align-middle mt-0 pt-0">
             <tbody className="tbody">
              {
                product?.length !== 0 && product?.map((item, index)=>{
                  return(
                    <tr className="text-center">
                  <td className="text-start" style={{ width: "280px" }}>
                    <div className="d-flex productBox">
                      <div className="imgWrapper_cart mr-3 mb-0">
                        <Link to={`/product/details/${item.product?.id}`}>
                          <img
                            src={item?.product?.image}
                            className="img-fluid image_cart"
                            style={{
                              width: "60px",
                              height: "60px",
                              objectFit: "cover",
                              borderRadius: "5px",
                              marginRight: "50px",
                            }}
                            alt={item?.product?.productTitle}
                          />
                        </Link>
                      </div>
    
                      <div className="info" style={{ width: "250px" }}>
                        <h6 className="mb-1">
                          {(item?.product?.productTitle ?? item?.product?.name ?? "").substr(
                            0,
                            25
                          ) + "..."}
                        </h6>
    
                       
                      </div>
                    </div>
                  </td>
    
                  <td className="item_td" style={{ width: "250px" }}>
                    <div className="d-flex flex-column">
                      <span className="newPrice text-danger fw-bold">
                        Rs.{item?.product?.price}
                      </span>
                      <del className="oldPrice small text-muted">Rs.{item?.product?.price}</del>
                    </div>
                  </td>
    
                  <td className="item_td" style={{ width: "180px" }}>
                   {item?.product?.quantity}
                  </td>
    
                  <td className="fw-bold item_td" style={{ width: "180px" }}>
                    Rs.{item.product?.price * item?.product?.quantity}
                  </td>
    
                  
                </tr>
    
                  )
                })
              }
                        
                      </tbody>
            </table>
          </div>
    
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Disagree</Button>
              <Button onClick={handleClose} autoFocus>
                Agree
              </Button>
            </DialogActions>
          </Dialog>
          </>
  )
}

export default Orders
