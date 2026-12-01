import React, { useEffect, useState } from 'react'
import './Orders.css';
import { fetchDataFromApi, postData } from '../../utils/Api';
import Pagination from '@mui/material/Pagination';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Link } from 'react-router-dom';
import empty_order from '../../assets/images/empty_order2.webp'



const Orders = () => {
    const [order, setOrder] = useState({ orderList: [], totalPages: 0, page: 1 });
    const [page, setPage] = useState(1);
    const [open, setOpen] = useState(false);
    const [product, setProduct] = useState([]);

    const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!user?.userId) return;

  const fetchOrders = async () => {
    try {
      let res = await fetchDataFromApi(
        `/api/order?userId=${user.userId}&page=1`
      );
      let apiOrders = Array.isArray(res?.orderList) ? res.orderList : [];
      const allLocalOrders = JSON.parse(localStorage.getItem('paidOrders') || '[]');
      let localOrders = allLocalOrders.filter((item) => item.userId === user.userId);
      const apiPaymentIds = new Set(apiOrders.map((item) => item.paymentId));
      const unsyncedOrders = localOrders.filter((item) => !apiPaymentIds.has(item.paymentId));

      if (unsyncedOrders.length) {
        const syncResults = await Promise.allSettled(unsyncedOrders.map((item) => {
          const payload = { ...item };
          delete payload.id;
          return postData('/api/order/add', payload);
        }));
        const syncedPaymentIds = new Set(
          unsyncedOrders
            .filter((item, index) => syncResults[index].status === 'fulfilled')
            .map((item) => item.paymentId)
        );

        if (syncedPaymentIds.size) {
          localStorage.setItem('paidOrders', JSON.stringify(
            allLocalOrders.filter((item) => !syncedPaymentIds.has(item.paymentId))
          ));
          res = await fetchDataFromApi(`/api/order?userId=${user.userId}&page=1`);
          apiOrders = Array.isArray(res?.orderList) ? res.orderList : apiOrders;
          localOrders = localOrders.filter((item) => !syncedPaymentIds.has(item.paymentId));
        }
      }

      const savedPaymentIds = new Set(apiOrders.map((item) => item.paymentId));
      const orderList = [...apiOrders, ...localOrders.filter((item) => !savedPaymentIds.has(item.paymentId))];
      setOrder({ ...res, orderList, totalPages: Math.max(res?.totalPages || 0, 1), page: 1 });
    } catch (error) {
      console.error("Failed to fetch orders", error);
    }
  };

  fetchOrders();
}, [user?.userId]);


    const showProducts = (id) =>{
      const localOrder = JSON.parse(localStorage.getItem('paidOrders') || '[]').find((item) => item.userId === user?.userId && item.id === id);
      if (localOrder) {
        setProduct(localOrder.products || []);
        setOpen(true);
        return;
      }
      fetchDataFromApi(`/api/order/${id}`).then((res)=>{
        setOpen(true);
        setProduct(res.products);
        console.log("aaa", res.products);
      })

    }

    const handleChange = (event, value) =>{
              //context.setProgress(20);
              setPage(value);
              fetchDataFromApi(`/api/order?userId=${user?.userId}&page=${value}`).then((res) => {
                const apiOrders = Array.isArray(res?.orderList) ? res.orderList : [];
                const localOrders = JSON.parse(localStorage.getItem('paidOrders') || '[]').filter((item) => item.userId === user?.userId);
                const apiPaymentIds = new Set(apiOrders.map((item) => item.paymentId));
                setOrder({ ...res, orderList: [...apiOrders, ...localOrders.filter((item) => !apiPaymentIds.has(item.paymentId))] });
                //context.setProgress(100);
                console.log(res);
              })

        }  
 

  const handleClose = () => {
    setOpen(false);
  };  

  if (!order?.orderList?.length){
              return <div className='mt-4'>
                  <center>
                    <h3>There is no order yet !</h3>
                    <img src={empty_order} alt='' style={{width:"200px"}}/>
                  </center>
                </div>
              
      }

  return (
    <>
    <section className="section py-4">
  <div className="container">
    <h3 className="hd mb-4">My Orders</h3><hr/>

    <div className="table-responsive order-table card">
      <table className="table align-middle orderTable">
        <thead>
          <tr>
            <th>Payment ID</th>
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

        <tbody>
            {
                order?.orderList?.map((item, index)=>{
                    return(
                        <tr key={item.id || item.paymentId}>
                            <td><span className='text_blue'>{item.paymentId}</span></td>
                            <td>{item.name}</td>
                            <td><Button variant="outlined" onClick={() => showProducts(item?.id)}>
                                view Products
                              </Button>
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
         
        
         
         
    </div>
    <div className="d-flex tableFooter mb-4">
                <p>Page <b>{order?.page || page}</b> of <b>{order?.totalPages || 1}</b></p>
                <div className='paginationWrapper'>
                <Pagination count={order?.orderList?.totalPages} color="success" className="pagination" onChange={handleChange}/>
                </div>
        </div>    
  </div>
  
</section>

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
                    <Link to={`/product/details/${item.id}`}>
                      <img
                        src={item?.image}
                        className="img-fluid image_cart"
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "cover",
                          borderRadius: "5px",
                          marginRight: "50px",
                        }}
                        alt={item?.productTitle}
                      />
                    </Link>
                  </div>

                  <div className="info" style={{ width: "250px" }}>
                    <h6 className="mb-1">
                      {(item?.productTitle ?? item?.name ?? "").substr(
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
                    Rs.{item.price}
                  </span>
                  <del className="oldPrice small text-muted">Rs.{item.price}</del>
                </div>
              </td>

              <td className="item_td" style={{ width: "180px" }}>
               {item.quantity}
              </td>

              <td className="fw-bold item_td" style={{ width: "180px" }}>
                Rs.{item.price * item.quantity}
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
 
          

          
