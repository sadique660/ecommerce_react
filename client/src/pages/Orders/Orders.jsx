import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDataFromApi, postData } from '../../utils/Api';
import empty_order from '../../assets/images/empty_order2.webp';
import './Orders.css';

const statusFilters = [
  { key: 'on-the-way', label: 'On the way' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'cancelled', label: 'Cancelled' },
  { key: 'returned', label: 'Returned' },
];

const getOrderStatus = (order) => String(order?.status || 'confirmed').toLowerCase();
const getOrderDate = (order) => new Date(order?.date || order?.createdAt || 0);
const getProductTitle = (product) => product?.productTitle || product?.name || product?.product?.name || 'Order item';
const getProductImage = (product) => product?.image || product?.images?.[0] || product?.product?.image || product?.product?.images?.[0] || '';
const getProductId = (product) => product?.productId || product?.product?.id || product?.id || '';

const getStatusLabel = (order) => {
  const status = getOrderStatus(order);
  if (status.includes('deliver')) return 'Delivered';
  if (status.includes('cancel')) return 'Cancelled';
  if (status.includes('return')) return 'Returned';
  if (status.includes('ship') || status.includes('way')) return 'On the way';
  return status === 'pending' ? 'Order placed' : 'Order confirmed';
};

const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString(undefined, { month: 'short', day: '2-digit', year: 'numeric' });
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [selectedTime, setSelectedTime] = useState('');
  const [syncError, setSyncError] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!user?.userId) return;

    const loadOrders = async () => {
      try {
        let response = await fetchDataFromApi(`/api/order?userId=${encodeURIComponent(user.userId)}&page=1`);
        let apiOrders = Array.isArray(response?.orderList) ? response.orderList : [];
        const allLocalOrders = JSON.parse(localStorage.getItem('paidOrders') || '[]');
        let localOrders = allLocalOrders.filter((item) => item.userId === user.userId);
        const savedPayments = new Set(apiOrders.map((item) => item.paymentId));
        const unsyncedOrders = localOrders.filter((item) => !savedPayments.has(item.paymentId));

        if (unsyncedOrders.length) {
          const syncResults = await Promise.allSettled(unsyncedOrders.map(async (item) => {
            const payload = { ...item };
            delete payload.id;
            payload.products = await Promise.all((item.products || []).map(async (line) => {
              if (line.vendorId) return line;
              const productId = getProductId(line);
              if (!productId) return line;
              const product = await fetchDataFromApi(`/api/products/product/${productId}`);
              return { ...line, vendorId: product?.vendorId || line.product?.vendorId || '' };
            }));
            return postData('/api/order/add', payload);
          }));
          const syncedPayments = new Set(unsyncedOrders
            .filter((item, index) => syncResults[index].status === 'fulfilled')
            .map((item) => item.paymentId));
          const failedSync = syncResults.find((result) => result.status === 'rejected');

          if (failedSync) {
            const reason = failedSync.reason?.response?.data?.error || failedSync.reason?.response?.data?.msg || failedSync.reason?.message;
            setSyncError(`A paid order is still saved only in this browser. Server error: ${reason || 'unknown error'}. Reload to retry.`);
          } else {
            setSyncError('');
          }

          if (syncedPayments.size) {
            window.dispatchEvent(new Event('inventory-updated'));
            localStorage.setItem('paidOrders', JSON.stringify(allLocalOrders.filter((item) => !syncedPayments.has(item.paymentId))));
            response = await fetchDataFromApi(`/api/order?userId=${encodeURIComponent(user.userId)}&page=1`);
            apiOrders = Array.isArray(response?.orderList) ? response.orderList : apiOrders;
            localOrders = localOrders.filter((item) => !syncedPayments.has(item.paymentId));
          }
        }

        const apiPayments = new Set(apiOrders.map((item) => item.paymentId));
        setOrders([...apiOrders, ...localOrders.filter((item) => !apiPayments.has(item.paymentId))]
          .sort((a, b) => getOrderDate(b) - getOrderDate(a)));
      } catch (error) {
        console.error('Failed to fetch orders', error);
      }
    };

    loadOrders();
  }, [user?.userId]);

  const visibleOrders = useMemo(() => orders.filter((order) => {
    const status = getOrderStatus(order);
    const matchesStatus = selectedStatuses.length === 0 || selectedStatuses.some((filter) => {
      if (filter === 'on-the-way') return status.includes('ship') || status.includes('way');
      return status.includes(filter);
    });
    const date = getOrderDate(order);
    const ageDays = (Date.now() - date.getTime()) / (1000 * 60 * 60 * 24);
    const matchesTime = !selectedTime
      || (selectedTime === 'last-30-days' && ageDays <= 30)
      || (selectedTime === 'this-year' && date.getFullYear() === currentYear)
      || (selectedTime === 'last-year' && date.getFullYear() === currentYear - 1)
      || (selectedTime === 'older' && date.getFullYear() < currentYear - 1);
    const searchable = [order.paymentId, order.name, ...(order.products || []).map(getProductTitle)].join(' ').toLowerCase();
    return matchesStatus && matchesTime && searchable.includes(submittedQuery.toLowerCase());
  }), [orders, submittedQuery, selectedStatuses, selectedTime, currentYear]);

  const toggleStatus = (key) => {
    setSelectedStatuses((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
  };

  return (
    <section className="section py-4 my-orders-page">
      <div className="container-fluid">
        <h1 className="orders-page-heading">My Orders</h1>
        <div className="orders-layout">
          <aside className="orders-filters">
            <h3>Filters</h3>
            <div className="orders-filter-group">
              <h4>Order status</h4>
              {statusFilters.map((filter) => <label key={filter.key}>
                <input type="checkbox" checked={selectedStatuses.includes(filter.key)} onChange={() => toggleStatus(filter.key)} />
                <span>{filter.label}</span>
              </label>)}
            </div>
            <div className="orders-filter-group">
              <h4>Order time</h4>
              {[
                ['last-30-days', 'Last 30 days'],
                ['this-year', String(currentYear)],
                ['last-year', String(currentYear - 1)],
                ['older', 'Older'],
              ].map(([value, label]) => <label key={value}>
                <input type="radio" name="order-time" checked={selectedTime === value} onChange={() => setSelectedTime(selectedTime === value ? '' : value)} />
                <span>{label}</span>
              </label>)}
            </div>
          </aside>

          <main className="orders-results">
            <form className="orders-search" role="search" onSubmit={(event) => { event.preventDefault(); setSubmittedQuery(query.trim().toLowerCase()); }}>
              <input aria-label="Search orders" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your orders here" />
              <button type="submit">
                <svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></svg>
                <span>Search Orders</span>
              </button>
            </form>
            {syncError && <div className="alert alert-danger" role="alert">{syncError}</div>}

            {visibleOrders.length ? visibleOrders.map((order) => {
              const paymentId = order.paymentId || order.id;
              const products = Array.isArray(order.products) ? order.products : [];
              return <article className="order-card" key={paymentId}>
                <div className="order-card-meta">
                  <span>Order placed {formatDate(order.date || order.createdAt)}</span>
                  <span>Order ID: {paymentId}</span>
                </div>
                {products.map((product, index) => {
                  const image = getProductImage(product);
                  const productId = getProductId(product);
                  const statusLabel = getStatusLabel(order);
                  return <div
                    className="order-product-row"
                    key={`${productId || paymentId}-${index}`}
                  >
                    <Link
                      className="order-product-image"
                      to={`/orders/${encodeURIComponent(paymentId)}`}
                      state={{ order }}
                      aria-label={`View order ${paymentId}`}
                    >
                      {image ? <img src={image} alt={getProductTitle(product)} /> : <span>No image</span>}
                    </Link>
                    <Link className="order-product-name" to={`/orders/${encodeURIComponent(paymentId)}`} state={{ order }}>
                      <strong>{getProductTitle(product)}</strong>
                      <small>Qty: {product.quantity || 1}</small>
                    </Link>
                    <div className="order-product-price">₹{Number(product.price || 0) * Number(product.quantity || 1)}</div>
                    <div className="order-product-status">
                      <strong><i className={`status-dot ${statusLabel.toLowerCase().replaceAll(' ', '-')}`} />{statusLabel} {statusLabel === 'Delivered' ? `on ${formatDate(order.date)}` : ''}</strong>
                      <small>{statusLabel === 'Delivered' ? 'Your item has been delivered' : `Payment ${order.status === 'pending' ? 'received' : 'confirmed'}`}</small>
                    </div>
                  </div>;
                })}
              </article>;
            }) : <div className="orders-empty"><img src={empty_order} alt="" /><h3>{orders.length ? 'No orders match your filters' : 'There is no order yet'}</h3></div>}
          </main>
        </div>
      </div>
    </section>
  );
};

export default Orders;
