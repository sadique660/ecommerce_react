import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { MyContext } from '../../App';
import { fetchDataFromApi } from '../../utils/Api';
import './Invoice.css';

const Invoice = () => {
  const context = useContext(MyContext);
  const [order, setOrder] = useState([]);
  const { id } = useParams();
  const vendorId = context.user?.userId;
  const lineItemsTotal = (order?.products || []).reduce((total, item) => (
    total + (Number(item.total) || (Number(item.price) || 0) * (Number(item.quantity) || 1))
  ), 0);
  const grandTotal = Number(order?.amount) || lineItemsTotal;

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

  return (
    <div className='right-content1 body invoice-page'>
      <article className="invoice-sheet">
        <div className="invoice-heading">
          <div className="invoice-brand">
            <span className="invoice-eyebrow">SHOPSTIC</span>
            <h1>Invoice</h1>
          </div>
          <div className="invoice-meta">
            <p><span>Invoice number</span><strong>{order.paymentId}</strong></p>
            <p><span>Invoice date</span><strong>{new Date(order.date).toLocaleDateString()}</strong></p>
            <p><span>Payment status</span><strong className={`invoice-status ${order?.status === 'confirmed' ? 'is-confirmed' : ''}`}>{order.status}</strong></p>
          </div>
        </div>

        <section className="invoice-customer">
          <div className="invoice-section-title">
            <span>Bill to</span>
            <h2>Customer details</h2>
          </div>
          <div className="invoice-customer-info">
            <strong>{order.name}</strong>
            <span>{order.email}</span>
            <span>{order.phoneNumber}</span>
            <span>{order.address}{order.pincode ? `, ${order.pincode}` : ''}</span>
          </div>
        </section>

        <section className="invoice-items" aria-label="Invoice items">
          <table className="invoice-table">
            <thead>
              <tr>
                <th className="invoice-number">#</th>
                <th>Product description</th>
                <th className="invoice-quantity">Qty</th>
                <th className="invoice-money">Unit price</th>
                <th className="invoice-money">Amount</th>
              </tr>
            </thead>
            <tbody>
              {order?.products?.map((item, index) => (
                <tr key={index}>
                  <td className="invoice-number">{index + 1}</td>
                  <td>{item.productTitle}{item.variantLabel && <small className="invoice-item-variant">{item.variantLabel}</small>}</td>
                  <td className="invoice-quantity">{item.quantity}</td>
                  <td className="invoice-money">{'\u20B9'}{item.price}</td>
                  <td className="invoice-money">{'\u20B9'}{item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="invoice-summary">
          <p className="invoice-thank-you">Thank you for your order.</p>
          <div className="invoice-total">
            <span>Grand total</span>
            <strong>₹{grandTotal.toLocaleString('en-IN')}</strong>
          </div>
        </section>

        <footer className="invoice-footer">
          <strong>SHOPSTIC</strong>
          <span>We appreciate your business.</span>
        </footer>
      </article>
    </div>
  );
};

export default Invoice
