import React, { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { fetchDataFromApi } from '../../utils/Api';
import './OrderDetails.css';

const formatDateTime = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : date.toLocaleString(undefined, { month: 'short', day: '2-digit', hour: 'numeric', minute: '2-digit' });
};

const OrderDetails = () => {
  const { paymentId: routePaymentId } = useParams();
  const paymentId = decodeURIComponent(routePaymentId || '');
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);
  const [notFound, setNotFound] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (location.state?.order) {
      setOrder(location.state.order);
      setLoading(false);
      return;
    }

    const localOrder = JSON.parse(localStorage.getItem('paidOrders') || '[]')
      .find((item) => item.paymentId === paymentId && (!user?.userId || item.userId === user.userId));
    if (localOrder) {
      setOrder(localOrder);
      setLoading(false);
      return;
    }

    let cancelled = false;
    const loadOrder = async () => {
      const response = user?.userId
        ? await fetchDataFromApi(`/api/order?userId=${encodeURIComponent(user.userId)}&page=1`)
        : null;
      const found = response?.orderList?.find((item) => item.paymentId === paymentId);
      if (!cancelled) {
        setOrder(found || null);
        setNotFound(!found);
        setLoading(false);
      }
    };

    loadOrder().catch((error) => {
      console.error('Could not load order details:', error);
      if (!cancelled) {
        setNotFound(true);
        setLoading(false);
      }
    });

    return () => { cancelled = true; };
  }, [paymentId, user?.userId, location.state]);

  if (loading) return <section className="order-detail-page"><div className="order-detail-loading">Loading order details…</div></section>;
  if (notFound || !order) return <section className="order-detail-page"><div className="order-detail-loading">Order details could not be found. <Link to="/orders">Back to My Orders</Link></div></section>;

  const products = Array.isArray(order.products) ? order.products : [];
  const itemSubtotal = products.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);
  const status = String(order.status || 'pending').toLowerCase();
  const canceled = status.includes('cancel');
  const delivered = status.includes('deliver');
  const confirmed = !['pending', ''].includes(status) && !canceled;

  return (
    <section className="order-detail-page">
      <div className="container-fluid order-detail-container">
        <Link to="/orders" className="order-detail-heading">My Orders</Link>

        <div className="order-detail-grid">
          <main className="order-detail-main">
            {products.map((item, index) => {
              const title = item.productTitle || item.name || item.product?.name || 'Order item';
              const image = item.image || item.images?.[0] || item.product?.image || item.product?.images?.[0];
              const productId = item.productId || item.product?.id || item.id;
              return <article className="order-detail-product" key={`${item.productId || paymentId}-${index}`}>
                <div className="order-detail-product-info">
                  <p className="order-detail-shared">Order placed through Shopstic</p>
                  <h1>{title}</h1>
                  {item.variantLabel && <p className="order-detail-variant">Option: {item.variantLabel}</p>}
                  <p className="order-detail-seller">Seller: {item.vendorName || item.sellerName || 'Shopstic seller'}</p>
                  <strong className="order-detail-price">₹{Number(item.price || 0)} <span>× {item.quantity || 1}</span></strong>
                </div>
                {image && (productId
                  ? <Link className="order-detail-thumbnail-link" to={`/product/details/${productId}`} aria-label={`View ${title}`}><img className="order-detail-thumbnail" src={image} alt={title} /></Link>
                  : <img className="order-detail-thumbnail" src={image} alt={title} />)}
                <div className="order-timeline">
                  <div className="timeline-step complete"><i /><div><strong>Order placed</strong><span>{formatDateTime(order.date || order.createdAt)}</span></div></div>
                  <div className={`timeline-step ${confirmed ? 'complete' : ''}`}><i /><div><strong>{canceled ? 'Cancelled' : delivered ? 'Delivered' : confirmed ? 'Order confirmed' : 'Confirmation pending'}</strong><span>{delivered ? 'Your item has been delivered' : confirmed ? 'The seller has confirmed your order' : 'We are processing your order'}</span></div></div>
                </div>
              </article>;
            })}
            <div className="order-reference">Order ID <strong>{paymentId}</strong></div>
          </main>

          <aside className="order-detail-aside">
            <details open>
              <summary><span><strong>Delivery details</strong><small>Delivering to {order.name || 'customer'}</small></span></summary>
              <div className="order-detail-content">
                <strong>{order.name}</strong>
                <p>{order.address}{order.pincode ? `, ${order.pincode}` : ''}</p>
                {order.phoneNumber && <p>Phone: {order.phoneNumber}</p>}
                {order.email && <p>Email: {order.email}</p>}
              </div>
            </details>
            <details open>
              <summary><span><strong>Price details</strong><small>Paid ₹{Number(order.amount || itemSubtotal)} by online payment</small></span></summary>
              <div className="order-detail-content price-lines">
                <p><span>Items ({products.reduce((sum, item) => sum + Number(item.quantity || 1), 0)})</span><span>₹{itemSubtotal}</span></p>
                <p><span>Payment status</span><span className="payment-paid">Paid</span></p>
                <p className="price-grand-total"><strong>Total paid</strong><strong>₹{Number(order.amount || itemSubtotal)}</strong></p>
                <p className="payment-reference">Payment ID: {paymentId}</p>
              </div>
            </details>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default OrderDetails;
