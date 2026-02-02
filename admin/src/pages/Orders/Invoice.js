import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { MyContext } from '../../App';
import { fetchDataFromApi } from '../../utils/Api';


const Invoice = () => {
  const context = useContext(MyContext);
  const [order, setOrder] = useState([]);
  const { id } = useParams();
  const vendorId = context.user?.userId;

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!vendorId || !id) return;

    const fetchOrders = async () => {
      try {
        const res = await fetchDataFromApi(
          `/api/order/vendor/${vendorId}/payment/${id}`
        );

        setOrder(res);
        console.log("order data", res);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      }
    };

    fetchOrders();
  }, [vendorId, id]);

  const styles = {
  container: {
    maxWidth: "800px",
    margin: "auto",
    padding: "10px",
    fontFamily: "Arial",
    border: "1px solid #ddd",
    background: "#fff",
    
    
  },
  header: {
    textAlign: "center",
    borderBottom: "1px solid #ddd",
    paddingBottom: "10px"
  },
  section: {
    marginTop: "20px"
  },
  table: {
    width: "100%",
    marginTop: "20px",
    borderCollapse: "collapse"
  },
  total: {
    textAlign: "right",
    marginTop: "20px"
  },
  footer: {
    marginTop: "30px",
    textAlign: "center",
    fontSize: "14px"
  }
};

  return (
    <>
    <div className='right-content1 body'>
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h3>INVOICE</h3>
        <p>Payment ID: {order.paymentId}</p>
        <p>Date: {new Date(order.date).toLocaleDateString()}</p>
      </div>

      {/* Customer Details */}
      <div style={styles.section}>
        <h3>Customer Details</h3>
        <p><strong>Name:</strong> {order.name}</p>
        <p><strong>Email:</strong> {order.email}</p>
        <p><strong>Phone:</strong> {order.phoneNumber}</p>
        <p><strong>Address:</strong> {order.address}, {order.pincode}</p>
      </div>

      {/* Products Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>#</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {order?.products?.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.productTitle}</td>
              <td>{item.quantity}</td>
              <td>₹{item.price}</td>
              <td>₹{item.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Grand Total */}
      <div style={styles.total}>
        <h4>Grand Total: ₹{order.amount}</h4>
        <p>Status: {order.status}</p>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <p>Thank you for your purchase!</p>
      </div>
    </div>
    </div>
    </>
  );
};


export default Invoice
