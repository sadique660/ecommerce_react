import React, { useContext, useEffect, useState } from 'react'
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import { MyContext } from '../../App';
import { IoBagCheck } from "react-icons/io5";
import { useCartContext, CartContext } from "../../context/CartContext";
import { TotalItem, TotalPrice, ShippingFee, Gst } from '../../reducer/CartReducer';
import './Checkout.css'
import { fetchDataFromApi, postData, editData } from '../../utils/Api';
import { useNavigate } from 'react-router-dom';




const Checkout = () => {
    
    const context = useContext(MyContext);
    const { myCart } = useCartContext(CartContext);
    const [cartData, setCartData] = useState([]);
    const [addressData, setAddressData] = useState(null);
    const [formFields, setFormfields] = useState({
        fullName:'',
        country:'',
        addressLine1:'',
        addressLine2:'',
        city:'',
        state:'',
        pincode:'',
        phoneNumber:'',
        email:'',
        customerId:''
        });

    const history = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"))
    const userId = user?.userId;
    useEffect(() => {
        if (user?.userId) {
          setFormfields(prev => ({
            ...prev,
            customerId: user?.userId,
            //email: user.email,
          }));
        }
    }, []);

     useEffect(()=>{
                fetchDataFromApi(`/api/address/${userId}`).then((res)=>{
                setAddressData(res);
                console.log("dekho zrara", res);
              });
              
             },[])
             /*
      useEffect(()=>{
                fetchDataFromApi(`/api/customer/${userId}`).then((res)=>{
                setAddressData(res);
                console.log("dekho zrara", res);
              })
              
              
             },[])
        */
       useEffect(() => {
        if (addressData) {
          setFormfields(prev => ({
            ...prev,
            ...addressData,
          }));
        }
      }, [addressData]);

    const onChangeInput = (e) => {
      const { name, value } = e.target;
      setFormfields(prev => ({
        ...prev,
        [name]: value,
      }));
    };

    const handleChangeCountry = (event) => {
    setCountry(event.target.value);
     setFormfields(()=>({
        ...formFields,
        country:event.target.value
        }))
  };

  
  
  const checkout=(e)=>{
    e.preventDefault();
    console.log("hudi baba", formFields);
      if(formFields.fullName==""){
       context.setAlertBox({
                open:true,
                color:"error",
                msg:"Full Name cant be blank !"
        })
        return false;
      }
       
      if(formFields.addressLine1==""){
       context.setAlertBox({
                open:true,
                color:"error",
                msg:"Address Line 1 cant be blank !"
        })
        return false;
      }
      if(formFields.addressLine2==""){
       context.setAlertBox({
                open:true,
                color:"error",
                msg:"Flat / Apartment 2 cant be blank !"
        })
        return false;
      }
      if(formFields.city==""){
       context.setAlertBox({
                open:true,
                color:"error",
                msg:"City cant be blank !"
        })
        return false;
      }
      if(formFields.state==""){
       context.setAlertBox({
                open:true,
                color:"error",
                msg:"State cant be blank !"
        })
        return false;
      }
      if(formFields.pincode==""){
       context.setAlertBox({
                open:true,
                color:"error",
                msg:"Pin Code cant be blank !"
        })
        return false;
      }
      if(formFields.phoneNumber==""){
       context.setAlertBox({
                open:true,
                color:"error",
                msg:"Phone cant be blank !"
        })
        return false;
      }
      if(formFields.email==""){
       context.setAlertBox({
                open:true,
                color:"error",
                msg:"Email  cant be blank !"
        })
        return false;
      }
      //const addr = formFields.addressLine1 + formFields.addressLine2;
      const addressInfo = {
        name:formFields.fullName,
        phoneNumber:formFields.phoneNumber,
        addressLine1:"Ranchi-Jharkhand",
        pincode:formFields.pincode,
        date: new Date().toLocaleString(
          "en-US",{
            month:"short",
            day:"2-digit",
            year:"numeric",
          }
        )
      }
      const key =import.meta.env.VITE_RAZORPAY_KEY_ID;
      const secret=import.meta.env.VITE_RAZORPAY_KEY_SECRET;
      
      //const apiKey = import.meta.env.VITE_API_KEY;
      var options = {
       
        key:key,
        key_secret:secret,
        amount: (TotalPrice(myCart)*100),
        currency:"INR",
        order_reciept:'order_rcptid'+ formFields.fullName,
        name:"E-Bharat",
        description:"For Testing Purpose",
        handler: function(response){
          //console.log(response)
          const paymentId = response.razorpay_payment_id
          const totalamount = (TotalPrice(myCart));
          const payload = {
                name:addressInfo.name,
                phoneNumber:formFields.phoneNumber,
                address:"Central Street",
                pincode:formFields.pincode,
                amount:totalamount,
                paymentId:paymentId,
                email:user.email,
                userId:user.userId,
                products:myCart
                  
                
            }
            
            postData(`/api/order/add`, payload).then((res)=>{
              //console.log("payment Done");
              postData('/api/address/add', formFields).then(res=>{
                console.log("abra ka dabra",res);
               
              }) 
               //for update stock product after order
                myCart.forEach(item => {
                  editData(`/api/products/product/${item.productId}/stock`, {
                    quantity: item.quantity
                    
                  });
                  
                  console.log("Succesfully updated product quantity");
                });
              history("/ordersuccess");
              alert(item.id);
            })
           console.log("payLoad =", payload)

          },
          theme:{
            color:"#3399cc"
          },
          prefill: {
           
            name: formFields.fullName,
            email: user.email,
            contact: formFields.phoneNumber
          },
         


      }
       
      var pay = new window.Razorpay(options);
      pay.open();


  }

  return (
    <section className='section'>
        <div className='container'>
            <form className='checkoutForm' onSubmit={checkout}>
                <div className='row'>
                    <div className='col-md-8 card shadow mt-3 billing_detail'>
                        <h2 className='hd'>Billing Details</h2>
                        

                        <div className='row mt-3'>
                            <div className='col-md-6'>
                                <div className='form-group'>
                                    <TextField  label="Full Name" variant="outlined"  size='small' 
                                    name="fullName"  value={formFields.fullName} onChange={onChangeInput} />
                                </div>
                            </div>

                            <div className='col-md-6'>
                                <div className='form-group'>
                                     <TextField  label="Country" variant="outlined"  size='small' 
                                    name="country"  value={formFields.country} onChange={onChangeInput} />
                                </div>
                            </div>
                        </div>
                        <div className='row'>
                            <div className='col-md-12'>
                                <div className='form-group'>
                                    <TextField  label="Street Address" variant="outlined" size='small'
                                    name="addressLine1"  value={formFields?.addressLine1} onChange={onChangeInput} />
                                </div>

                                 <div className='form-group'>
                                    <TextField  label="Flat / Apartment" variant="outlined" size='small'
                                     name="addressLine2"  value={formFields?.addressLine2} onChange={onChangeInput} />
                                </div>
                            </div>
                        </div>
                        <div className='row'>
                            <div className='col-md-6'>
                                 <div className='form-group'>
                                    <TextField  label="City / Town" variant="outlined" size='small'
                                     name="city"  value={formFields.city} onChange={onChangeInput} />
                                </div>
                            </div>
                            <div className='col-md-6'>
                                 <div className='form-group'>
                                    <TextField  label="State" variant="outlined" size='small' 
                                     name="state"  value={formFields.state} onChange={onChangeInput} />
                                </div>
                            </div>
                        </div>
                        <div className='row'>
                            <div className='col-md-6'>
                                 <div className='form-group'>
                                    <TextField  label="Postal Code" variant="outlined" size='small' 
                                     name="pincode"  value={formFields.pincode} onChange={onChangeInput} />
                                </div>
                            </div>

                            <div className='col-md-6'>
                                 <div className='form-group'>
                                    <TextField  label="Contact Number" variant="outlined" size='small' 
                                    name="phoneNumber" onChange={onChangeInput}/>
                                </div>
                            </div>
                            <div className='col-md-12'>
                                 <div className='form-group'>
                                    <TextField  label="Email Id" variant="outlined" size='small' 
                                    name="email" onChange={onChangeInput}   />
                                </div>
                            </div>

                        </div>
                    </div>
                    <div className='col-md-4'>
  <div className='card orderInfo mt-3'>
    <div className='top-head'>
   
        <h5 className='hd'>Order Summry</h5><p>(Total Items : {TotalItem(myCart)})</p>
        
    </div>                                   
    <div className='table-responsive'>
      <table className='table table-borderless w-100'>
        <thead>
          <tr>
            <th className='product'>Product</th>
            <th className='subTotal text-right'> Total</th>
          </tr>
        </thead>

        <tbody>
         
            {
              myCart.length !== 0 && myCart.map((item, index)=>{
                return(
                  <>
                   <tr>
                    <td>{item?.productTitle?.slice(0, 15)}<b> x{item?.quantity}</b></td>
                    <td className="text-right">{item?.price}</td>
                    </tr>
                  </>
                )
              })
            }
           
                        
                        
                         
              
               
               <tr>
                <td><h6>Shipping Fee : </h6></td>
                <td> {ShippingFee(myCart)}</td>
               </tr>
                
             
          
            <hr/>
           <tr>
            <td>Sub Total</td>
            <td className="text-right">{TotalPrice(myCart)}</td>
          </tr>
          
          
            
         
        </tbody>
      </table>
    </div>
    <button type='submit' className='btn btn-danger btn-big'><IoBagCheck />Proceed to pay</button>

  </div>
</div>

                </div>
           </form>
        </div>
    </section>
  )
}

export default Checkout

