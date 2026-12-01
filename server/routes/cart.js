const  {  CartModal } = require('../models/cart');
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const { CustomerModal } = require('../models/customer');
const { UserModal } = require('../models/user');
// signup route — corrected

router.post('/add', async (req, res) => {
  try {
    const { productTitle, image, rating, price, quantity, subTotal, productId, userId, vendorId, variantId, variantLabel } = req.body;
    
    // Check if this product is already in this user's cart
    const existingItem = await CartModal.findOne({
      productId,
      userId,
      $and: [
        variantId
          ? { variantId }
          : { $or: [{ variantId: '' }, { variantId: { $exists: false } }] },
        variantLabel
          ? { variantLabel }
          : { $or: [{ variantLabel: '' }, { variantLabel: { $exists: false } }] },
      ],
    });

    if (existingItem) {
      const updatedItem = await CartModal.findByIdAndUpdate(
        existingItem._id,
        {
          quantity: (Number(existingItem.quantity) || 0) + (Number(quantity) || 1),
          subTotal: (Number(existingItem.quantity) + (Number(quantity) || 1)) * (Number(price) || 0),
          price,
          updatedAt: new Date(),
        },
        { new: true }
      );
      return res.status(200).json({
        status: true,
        msg: "Cart quantity updated",
        cart: updatedItem,
      });
    }
      

    // Create new cart item
    const cartList = await CartModal.create({
      productTitle,
      image,
      rating,
      price,
      quantity,
      subTotal,
      productId,
      variantId: variantId || '',
      variantLabel: variantLabel || '',
      userId,
      vendorId
    });

    return res.status(201).json({
      status: true,
      cart: cartList,
    });

  } catch (error) {
    console.error("cart error:", error);
    return res.status(500).json({
      status: false,
      msg: "Something went wrong",
    });
  }
});





router.get('/vendor/:vendorId', async (req, res) => {
  try {
    const cartItems = await CartModal.find({ vendorId: req.params.vendorId })
      .sort({ updatedAt: -1, _id: -1 })
      .lean();
    const customerIds = [...new Set(cartItems.map((item) => item.userId).filter((id) => mongoose.Types.ObjectId.isValid(id)))];
    const [customers, users] = customerIds.length
      ? await Promise.all([
          CustomerModal.find({ _id: { $in: customerIds } }).select('name').lean(),
          UserModal.find({ _id: { $in: customerIds } }).select('name').lean(),
        ])
      : [[], []];
    const customerNames = new Map([...users, ...customers].map((customer) => [String(customer._id), customer.name]));
    return res.json(cartItems.map((item) => ({
      ...item,
      customerName: customerNames.get(String(item.userId)) || 'A customer',
    })));
  } catch (error) {
    console.error('Could not fetch vendor cart notifications:', error);
    return res.status(500).json({ message: 'Could not fetch vendor cart items' });
  }
});

router.get('/', async (req, res)=>{
    try{
     const {userId} = req.query;  
      const cartList = await CartModal.find({userId});
            if(!cartList){
                res.status(500).json({
                    success:false
                })
                
            }
    res.send(cartList);

    }catch(error){
        res.status(500).json({success:false});
    }
})

// Remove purchased cart lines after a successful order.
router.post('/clear', async (req, res) => {
  try {
    const { userId, productIds } = req.body;
    if (!userId || !Array.isArray(productIds) || productIds.length === 0) {
      return res.status(400).json({ message: 'userId and productIds are required' });
    }

    const result = await CartModal.deleteMany({
      userId,
      productId: { $in: productIds.map(String) },
    });
    return res.status(200).json({ removedCount: result.deletedCount });
  } catch (error) {
    console.error('cart clear error:', error);
    return res.status(500).json({ message: 'Could not clear purchased cart items' });
  }
});


/*
router.delete("/:productId", async (req, res) => {
 try{
       const cartItem  = await CartModal.findById(req.params.id);
        if(!cartItem){
            res.status(404).json({msg:"The cart item is given id is not found"})
        }

        const deleteItem = await CartModal.findByIdAndDelete(req.params.id);

     
        if(!deleteItem){
            return res.status(400).json(
                {
                    success: false,
                    msg:"The cart item not found"
                })
        }else{
            return res.status(200).json(
                {
                    success: true,
                    msg:" cart deleted successfully"
                })
        }

 }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error
        })
     }
    
    
    
})
*/


router.delete("/:id", async (req, res) => {
  try {
    //const userId = req.query;  
    const { userId } = req.query;           // logged-in user
    const id = req.params.id;
     const deleteItem = await CartModal.findByIdAndDelete(req.params.id);
    

    res.json({ ok: true, message: "Item removed", deleteItem });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: "Server error" });
  }
});



router.get('/get/count', async (req, res) => {
  try {
    const cartCount = await CartModal.countDocuments();

    res.status(200).json({
      success: true,
      cartCount: cartCount
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

router.put('/:id', async (req, res) => {
    
    const cartList = await CartModal.findById(req.params.id,
        {
            productTitle:req.body.productTitle,
            image:req.body.image,
            rating:req.body.rating,
            price:req.body.price,
            quantity:req.body.quantity,
            subTotal:req.body.subTotal,
            productId:req.body.productId,
            userId:req.body.userId
        
        },
        {
            new:true
        }
    )
        
    if(!cartList){
        return res.status(400).json({msg:"cart item cant be updated"});
    }
    res.send(cartList);
       
});

module.exports =  router;
