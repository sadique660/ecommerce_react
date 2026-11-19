import React, { useContext, useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import { MyContext } from '../../App';
import { IoBagCheck } from 'react-icons/io5';
import { useCartContext, CartContext } from '../../context/CartContext';
import { TotalItem, TotalPrice } from '../../reducer/CartReducer';
import './Checkout.css';
import { fetchDataFromApi, postData } from '../../utils/Api';
import { useLocation, useNavigate } from 'react-router-dom';

const emptyAddress = (customerId, email = '') => ({
  fullName: '', country: '', addressLine1: '', addressLine2: '', city: '', state: '',
  pincode: '', phoneNumber: '', email, customerId: customerId || '',
});

const Checkout = () => {
  const context = useContext(MyContext);
  const { myCart, dispatch } = useCartContext(CartContext);
  const history = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const userId = user?.userId;
  let pendingBuyNowItem = null;
  try {
    pendingBuyNowItem = JSON.parse(sessionStorage.getItem('pendingBuyNowItem') || 'null');
  } catch (error) {
    console.error('Could not restore the Buy Now item:', error);
  }
  const buyNowItem = location.state?.buyNowItem || pendingBuyNowItem;
  const checkoutItems = buyNowItem ? [buyNowItem] : myCart;
  const [formFields, setFormFields] = useState(() => emptyAddress(userId, user?.email || ''));
  const [savedAddress, setSavedAddress] = useState(null);
  const [savingAddress, setSavingAddress] = useState(false);

  useEffect(() => {
    if (!userId) return;
    Promise.all([
      fetchDataFromApi(`/api/address/${userId}`),
      fetchDataFromApi(`/api/customer/${userId}`),
    ]).then(([address, profile]) => {
      const saved = address && !address.isAxiosError && address.customerId ? address : null;
      if (saved) setSavedAddress(saved);
      setFormFields((current) => ({
        ...current,
        ...(saved || {}),
        fullName: saved?.fullName || profile?.name || current.fullName,
        phoneNumber: saved?.phoneNumber || profile?.phone || current.phoneNumber,
        email: saved?.email || profile?.email || current.email || user?.email || '',
      }));
    }).catch((error) => console.error('Could not load saved checkout contact details:', error));
  }, [userId]);

  const onChangeInput = (event) => {
    const { name, value } = event.target;
    setFormFields((current) => ({ ...current, [name]: value }));
  };

  const showError = (message) => context.setAlertBox({ open: true, color: 'error', msg: message });
  const validateAddress = () => {
    const requiredFields = [
      ['fullName', 'Full Name'], ['country', 'Country'], ['addressLine1', 'Street Address'],
      ['addressLine2', 'Flat / Apartment'], ['city', 'City / Town'], ['state', 'State'],
      ['pincode', 'Postal Code'], ['phoneNumber', 'Contact Number'], ['email', 'Email Id'],
    ];
    const missing = requiredFields.find(([key]) => !String(formFields[key] || '').trim());
    if (missing) {
      showError(`${missing[1]} can't be blank!`);
      return false;
    }
    return true;
  };

  const saveAddress = async () => {
    if (savedAddress) return true;
    if (!validateAddress()) return false;
    if (!userId) {
      showError('Please sign in before saving a delivery address.');
      return false;
    }
    setSavingAddress(true);
    try {
      const result = await postData('/api/address/add', { ...formFields, customerId: userId });
      const address = result?.address || result;
      if (result?.success === false || !address?.customerId) throw new Error(result?.message || 'Unable to save address.');
      setSavedAddress(address);
      setFormFields((current) => ({ ...current, ...address }));
      context.setAlertBox({ open: true, color: 'success', msg: 'Delivery address saved.' });
      return true;
    } catch (error) {
      // The API rejects a second address; use the existing record if another request already saved it.
      const existing = await fetchDataFromApi(`/api/address/${userId}`);
      if (existing && !existing.isAxiosError && existing.customerId) {
        setSavedAddress(existing);
        setFormFields((current) => ({ ...current, ...existing }));
        return true;
      }
      showError(error?.response?.data?.message || error.message || 'Unable to save address. Please try again.');
      return false;
    } finally {
      setSavingAddress(false);
    }
  };

  const checkout = async (event) => {
    event.preventDefault();
    if (!savedAddress && !(await saveAddress())) return;
    if (!checkoutItems.length) {
      showError('Your cart is empty.');
      return;
    }

    let purchaseItems = checkoutItems;
    try {
      purchaseItems = await Promise.all(checkoutItems.map(async (item) => {
        const productId = item.productId || item._id || item.id;
        const product = await fetchDataFromApi(`/api/products/product/${productId}`);
        if (!product || product.isAxiosError || product.message) {
          throw new Error(`Unable to check stock for ${item.productTitle || item.name || 'a cart item'}.`);
        }
        if (product.variants?.length && !item.variantId) {
          throw new Error(`Choose an option for ${item.productTitle || item.name || 'this product'} before checkout.`);
        }
        const selectedVariant = item.variantId
          ? product.variants?.find((variant) => String(variant._id) === String(item.variantId))
          : null;
        if (item.variantId && !selectedVariant) {
          throw new Error(`The selected option for ${item.productTitle || item.name || 'a cart item'} is no longer available.`);
        }
        const available = Number(selectedVariant?.countInStock ?? product.countInStock) || 0;
        if (available < Number(item.quantity || 1)) {
          throw new Error(`${item.productTitle || item.name || 'A product'} has only ${available} item(s) available.`);
        }
        const regularPrice = Number(selectedVariant?.price ?? product.price) || 0;
        const salePrice = Number(selectedVariant?.discountPrice ?? product.discountPrice) || 0;
        return {
          ...item,
          productId,
          price: salePrice > 0 ? salePrice : regularPrice,
          regularPrice,
          variantId: selectedVariant?._id ? String(selectedVariant._id) : '',
          variantLabel: selectedVariant?.label || item.variantLabel || '',
          countInStock: available,
        };
      }));
    } catch (error) {
      showError(error.message || 'Unable to verify product availability. Please try again.');
      return;
    }

    const key = import.meta.env.VITE_RAZORPAY_KEY_ID;
    const options = {
      key,
      amount: TotalPrice(purchaseItems) * 100,
      currency: 'INR',
      order_receipt: `order_rcptid_${formFields.fullName}`,
      name: 'E-Bharat',
      description: 'Order payment',
      handler: async (response) => {
        const payload = {
          name: formFields.fullName,
          phoneNumber: formFields.phoneNumber,
          address: [formFields.addressLine1, formFields.addressLine2, formFields.city, formFields.state].filter(Boolean).join(', '),
          pincode: formFields.pincode,
          amount: TotalPrice(purchaseItems),
          paymentId: response.razorpay_payment_id,
          email: formFields.email || user?.email,
          userId,
          products: purchaseItems.map((item) => ({
            ...item,
            price: Number(item.price) || 0,
            total: (Number(item.price) || 0) * (Number(item.quantity) || 1),
            variantId: item.variantId || '',
            variantLabel: item.variantLabel || '',
            vendorId: item.vendorId ?? item.product?.vendorId ?? '',
          })),
        };
        const paidOrder = {
          ...payload,
          id: response.razorpay_payment_id,
          date: new Date().toISOString(),
          status: 'pending',
          products: payload.products,
        };
        try {
          await postData('/api/order/add', payload);
          window.dispatchEvent(new Event('inventory-updated'));
        } catch (error) {
          // Keep confirmed payments visible in this customer's order history if the order API is unavailable.
          try {
            const storedOrders = JSON.parse(localStorage.getItem('paidOrders') || '[]');
            if (!storedOrders.some((order) => order.paymentId === paidOrder.paymentId)) {
              localStorage.setItem('paidOrders', JSON.stringify([paidOrder, ...storedOrders]));
            }
          } catch (storageError) {
            console.error('Could not cache the paid order locally.', storageError);
          }
        }
        if (buyNowItem) {
          sessionStorage.removeItem('pendingBuyNowItem');
        } else {
          try {
            await postData('/api/cart/clear', {
              userId,
              productIds: purchaseItems.map((item) => item.productId || item._id || item.id).filter(Boolean),
            });
          } catch (error) {
            console.error('Could not remove purchased items from the saved cart:', error);
          } finally {
            dispatch({ type: 'CLEAR_CART' });
          }
        }
        history('/ordersuccess');
      },
      theme: { color: '#3399cc' },
      prefill: { name: formFields.fullName, email: formFields.email || user?.email, contact: formFields.phoneNumber },
    };
    const payment = new window.Razorpay(options);
    payment.open();
  };

  const addressText = savedAddress && [savedAddress.addressLine1, savedAddress.addressLine2, savedAddress.city, savedAddress.state, savedAddress.pincode].filter(Boolean).join(', ');

  return (
    <section className="section checkout-page">
      <div className="container">
        <ol className="checkout-steps" aria-label="Checkout progress">
          <li className={savedAddress ? 'complete' : 'active'}><span>1</span>Address</li>
          <li className="active"><span>2</span>Order Summary</li>
          <li><span>3</span>Payment</li>
        </ol>
        <form className="checkoutForm" onSubmit={checkout}>
          <div className="row">
            <div className="col-md-8">
              <div className="card shadow mt-3 billing_detail">
                <h2 className="hd">Delivery Address</h2>
                {savedAddress ? (
                  <div className="delivery-address">
                    <strong>Deliver to: {savedAddress.fullName}</strong>
                    <p>{addressText}</p>
                    {(formFields.phoneNumber || savedAddress.phoneNumber) && <p>Phone: {formFields.phoneNumber || savedAddress.phoneNumber}</p>}
                    {(formFields.email || savedAddress.email) && <p>Email: {formFields.email || savedAddress.email}</p>}
                  </div>
                ) : (
                  <>
                    <div className="row mt-3">
                      <div className="col-md-6"><TextField fullWidth label="Full Name" size="small" name="fullName" value={formFields.fullName} onChange={onChangeInput} /></div>
                      <div className="col-md-6"><TextField fullWidth label="Country" size="small" name="country" value={formFields.country} onChange={onChangeInput} /></div>
                    </div>
                    <div className="row mt-3">
                      <div className="col-md-12"><TextField fullWidth label="Street Address" size="small" name="addressLine1" value={formFields.addressLine1} onChange={onChangeInput} /></div>
                      <div className="col-md-12 mt-3"><TextField fullWidth label="Flat / Apartment" size="small" name="addressLine2" value={formFields.addressLine2} onChange={onChangeInput} /></div>
                    </div>
                    <div className="row mt-3">
                      <div className="col-md-6"><TextField fullWidth label="City / Town" size="small" name="city" value={formFields.city} onChange={onChangeInput} /></div>
                      <div className="col-md-6"><TextField fullWidth label="State" size="small" name="state" value={formFields.state} onChange={onChangeInput} /></div>
                    </div>
                    <div className="row mt-3">
                      <div className="col-md-6"><TextField fullWidth label="Postal Code" size="small" name="pincode" value={formFields.pincode} onChange={onChangeInput} /></div>
                      <div className="col-md-6"><TextField fullWidth label="Contact Number" size="small" name="phoneNumber" value={formFields.phoneNumber} onChange={onChangeInput} /></div>
                      <div className="col-md-12 mt-3"><TextField fullWidth label="Email Id" size="small" name="email" value={formFields.email} onChange={onChangeInput} /></div>
                    </div>
                    <div className="save-address-row">
                      <button type="button" className="btn btn-success" onClick={saveAddress} disabled={savingAddress}>
                        {savingAddress ? 'Saving…' : 'Save address'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="col-md-4">
              <div className="card orderInfo mt-3">
                <div className="top-head"><h5 className="hd">Order Summary</h5><p>(Total Items: {TotalItem(checkoutItems)})</p></div>
                <div className="table-responsive">
                  <table className="table table-borderless w-100">
                    <thead><tr><th className="product">Product</th><th className="subTotal text-right">Total</th></tr></thead>
                    <tbody>
                      {checkoutItems.map((item) => <tr key={`${item.productId || item.id}-${item.variantId || item.variantLabel || ''}`}><td>{item?.productTitle?.slice(0, 15)}{item.variantLabel && <small className="d-block text-muted">{item.variantLabel}</small>}<b> x{item?.quantity}</b></td><td className="text-right">{item?.price}</td></tr>)}
                      <tr><td>Sub Total</td><td className="text-right">{TotalPrice(checkoutItems)}</td></tr>
                    </tbody>
                  </table>
                </div>
                <button type="submit" className="btn btn-danger btn-big" disabled={!savedAddress || !checkoutItems.length}>
                  <IoBagCheck /> Proceed to pay
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Checkout;
