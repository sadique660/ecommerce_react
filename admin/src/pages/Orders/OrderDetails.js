import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { MyContext } from '../../App';
import { editData, fetchDataFromApi } from '../../utils/Api';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from "react-router-dom";
import Typography from '@mui/material/Typography';
import './OrderDetails.css';

import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { IoMdPrint } from "react-icons/io";
import Button from '@mui/material/Button';



const OrderDetails = () => {
  const context = useContext(MyContext);
  const [order, setOrder] = useState([]);
  const [statusValue, setStatusValue] = useState('');
  const [status, setStatus] = useState('');
  const { id } = useParams();
  const vendorId = context.user?.userId;
  const orderId = order?.orderId;

  useEffect(() => {
  if (!vendorId || !id) return;

  const fetchOrders = async () => {
    try {
      const res = await fetchDataFromApi(
        `/api/order/vendor/${vendorId}/payment/${id}`
      );

      setOrder(res);
      setStatusValue(res.status); // sync dropdown
      console.log("order data", res);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    }
  };

  fetchOrders();
}, [vendorId, id]);

const handleChange = async (event) => {
  const newStatus = event.target.value;
alert(order._id);
  // 1️⃣ Update UI immediately
  setStatusValue(newStatus);
  setOrder((prev) => ({
    ...prev,
    status: newStatus
  }));

  try {
    // 2️⃣ Update backend
    const res = await editData(
      `/api/order/${order._id}`,
      { status: newStatus }
    );
    
   
      const res1 = await fetchDataFromApi(
        `/api/order/vendor/${vendorId}/payment/${id}`
      );

      setOrder(res1);
  } catch (error) {
    console.error("Failed to update order status", error);
  }
};

const handleProductStatusChange = async (line, newStatus) => {
  const previousOrder = order;
  setOrder((prev) => ({ ...prev, products: prev.products.map((item) => item._id === line._id ? { ...item, status: newStatus } : item) }));
  try {
    const updatedOrder = await editData(
      `/api/order/${order._id}/products/${line._id}/status`,
      { status: newStatus, vendorId }
    );
    setOrder(updatedOrder);
  } catch (error) {
    console.error("Failed to update product order status", error);
    setOrder(previousOrder);
  }
};



  return (
    <>
      <div className='right-content1 body'>
            <div className='card shadow border-0 p-3 mt-4 w-100 flex-row'>
                    <h3 className='hd d-flex align-items-center'>Products View</h3>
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
            <Typography sx={{ color: 'text.primary' }}>Product View</Typography>
          </Breadcrumbs>
        </span>
      </div>

      <div className='card shadow productDetailsSection'>
            <div className='col-md-12'>
            
           
    <div className="order-page">

      {/* Header */}
      <div className="order-header">
        <h2>Order: #{order?.paymentId}</h2>
        <span>
          Current Status:&nbsp;
          { order?.status==="pending" ? 
            <span className="badge bg-danger">Pending</span>:
           <> 
           <span className="badge bg-success">{order?.status}</span>
            
           
            </>
            }
          </span>
          {order?.status !== "pending" ? (
            <span className="invoice_print ml-auto">
             <Link to={`/order/invoice/${order?.paymentId}`}> 
                <Button className='btn_save' variant="contained" size="small">
                  Generate Invoice
              </Button>
              </Link>
            </span>
          ) : null}

      </div>

      <div className="order-grid">

        {/* Customer Details */}
        <div className="card">
          <h3>Customer Details</h3>
          <div className='cust_details'>
          <p><strong>Name:</strong> {order?.name}</p>
          <p><strong>Email:</strong> {order?.email}</p>
          <p><strong>Phone:</strong> {order?.phoneNumber}</p>
          <p><strong>Address:</strong> {order?.address}, {order?.pincode}</p>
          <p><strong>City:</strong> {order?.city}</p>
          <p><strong>Pincode:</strong> {order?.pincode}</p>

        </div>
        </div>

        {/* Product Details */}
        <div className="card">
          <h3>Product Details</h3>
          {order?.products?.map((item) => (
            <div className="product-row" key={item._id || item.id}>
              <img src={item.image} alt={item.productTitle} />
              <div>
                <p><strong>{item.productTitle}</strong></p>
                              <p>Qty: {item.quantity}</p>
                <p>Product status: <strong>{item.status || order.status || 'pending'}</strong></p>
                <FormControl sx={{ mt: 1, minWidth: 190 }} size="small">
                  <InputLabel id={`status-${item._id}`}>Update product status</InputLabel>
                  <Select labelId={`status-${item._id}`} value={item.status || order.status || 'pending'} label="Update product status" onChange={(event) => handleProductStatusChange(item, event.target.value)}>
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="confirmed">Confirmed</MenuItem>
                    <MenuItem value="processing">Processing</MenuItem>
                    <MenuItem value="shipped">Shipped</MenuItem>
                    <MenuItem value="out_for_delivery">Out for delivery</MenuItem>
                    <MenuItem value="delivered">Delivered</MenuItem>
                    <MenuItem value="cancelled">Cancelled</MenuItem>
                  </Select>
                </FormControl>
                <p>Price: ₹{item.price}</p>
                <p>SubTotal: ₹{item.total} </p>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Info 
        <div className="card">
          <h3>Payment Info</h3>
          <p><strong>Method:</strong> {order.payment.method}</p>
          <p><strong>Transaction ID:</strong> {order.payment.transactionId}</p>
          <p><strong>Date:</strong> {order.payment.date}</p>
        </div>

        {/* Order Summary 
        <div className="card">
          <h3>Order Summary</h3>
          <p>Subtotal: ₹{order.summary.subtotal}</p>
          <p>Shipping: ₹{order.summary.shipping}</p>
          <p>Tax: ₹{order.summary.tax}</p>
          <hr />
          <h4>Total: ₹{order.summary.total}</h4>
        </div>
          */}
      </div>
    </div>
  

            </div>
        </div>

    </div>
    </>
  );
};


export default OrderDetails
