const  {  OrderModal } = require('../models/order');
const { AddressModal } = require('../models/address');
const { CustomerModal } = require('../models/customer');
const { Product } = require('../models/products');
const express = require('express');
const router = express.Router();

const addCustomerContactFallbacks = async (orders) => Promise.all(orders.map(async (order) => {
  if (order.email && order.phoneNumber) return order;
  const [profile, address] = await Promise.all([
    CustomerModal.findById(order.userId).select('email phone name').lean(),
    AddressModal.findOne({ customerId: order.userId }).select('email phoneNumber fullName').lean(),
  ]);
  return {
    ...order,
    email: order.email || address?.email || profile?.email || '',
    phoneNumber: order.phoneNumber || address?.phoneNumber || profile?.phone || '',
    name: order.name || address?.fullName || profile?.name || '',
  };
}));

// signup route — corrected

router.post('/add', async (req, res) => {
  try {
    // Payment callbacks and client-side recovery can submit the same order again.
    const existingOrder = await OrderModal.findOne({ paymentId: req.body.paymentId });
    if (existingOrder) {
      return res.status(200).json(existingOrder);
    }

    const savedAddress = req.body.userId
      ? await AddressModal.findOne({ customerId: req.body.userId })
      : null;
    const customerProfile = req.body.userId
      ? await CustomerModal.findById(req.body.userId).select('name phone email')
      : null;
    const rawPhoneNumber = req.body.phoneNumber || savedAddress?.phoneNumber || customerProfile?.phone;
    const phoneDigits = String(rawPhoneNumber || '').replace(/\D/g, '');
    const phoneNumber = phoneDigits ? Number(phoneDigits) : undefined;
    const rawPincode = req.body.pincode || savedAddress?.pincode;
    const pincode = rawPincode ? Number(String(rawPincode).replace(/\D/g, '')) : undefined;
    const address = req.body.address || [
      savedAddress?.addressLine1,
      savedAddress?.addressLine2,
      savedAddress?.city,
      savedAddress?.state,
    ].filter(Boolean).join(', ');

    //const { productTitle, image, rating, price, quantity, subTotal, productId, userId } = req.body;
   
    const order = new OrderModal({
      name:req.body.name || savedAddress?.fullName || customerProfile?.name,
      phoneNumber: Number.isFinite(phoneNumber) ? phoneNumber : undefined,
      address,
      pincode: Number.isFinite(pincode) ? pincode : undefined,
      amount:req.body.amount,
      paymentId:req.body.paymentId,
      email:req.body.email || savedAddress?.email || customerProfile?.email || '',
      userId:req.body.userId,
      products:req.body.products,
      
    });
    const decrementedStock = [];
    try {
      for (const item of order.products) {
        const quantity = Number(item.quantity) || 1;
        const filter = { _id: item.productId, countInStock: { $gte: quantity } };
        const update = { $inc: { countInStock: -quantity } };
        if (item.variantId) {
          filter.variants = {
            $elemMatch: { _id: item.variantId, countInStock: { $gte: quantity } },
          };
          update.$inc['variants.$.countInStock'] = -quantity;
        }
        const product = await Product.findOneAndUpdate(filter, update, { new: true });

        if (!product) {
          const error = new Error(`Insufficient stock for ${item.productTitle || 'a product in this order'}`);
          error.statusCode = 409;
          throw error;
        }
        decrementedStock.push({ productId: product._id, variantId: item.variantId, quantity });
      }

      await order.save();
    } catch (error) {
      await Promise.all(decrementedStock.map(({ productId, variantId, quantity }) =>
        Product.updateOne(
          { _id: productId },
          { $inc: {
            countInStock: quantity,
            ...(variantId ? { 'variants.$[variant].countInStock': quantity } : {}),
          } },
          variantId ? { arrayFilters: [{ 'variant._id': variantId }] } : {}
        )
      ));
      throw error;
    }
    res.status(201).json(order);

  } catch (error) {
    console.error("cart error:", error);
    return res.status(error.statusCode || 500).json({
      status: false,
      msg: "Order could not be saved",
      error: error.message,
    });
  }
});

//fetching order details user wise
router.get('/', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const perPage = 10;
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const totalPosts = await OrderModal.countDocuments({ userId });
    const totalPages = Math.ceil(totalPosts / perPage);

    if (totalPosts === 0) {
      return res.status(200).json({
        orderList: [],
        totalPages: 0,
        page: 1,
      });
    }

    if (page > totalPages) {
      return res.status(404).json({ message: "Page Not Found!" });
    }

    const orderList = await OrderModal.find({ userId })
      .skip((page - 1) * perPage)
      .limit(perPage)
      .sort({ date: -1, _id: -1 })
      .exec();

    return res.status(200).json({
      orderList,
      totalPages,
      page,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

//fetching order details Vendor wise
router.get('/vendor/:vendorId/products', async (req, res) => {
  try {
    const { vendorId } = req.params;

    const orders = await OrderModal.aggregate([
      // 1️⃣ Match orders that contain this vendor
      // 2️⃣ Unwind products array
      { $unwind: "$products" },

      // 3️⃣ Keep only this vendor's products
      {
        $lookup: {
          from: "products",
          let: { productId: "$products.productId" },
          pipeline: [
            { $match: { $expr: { $eq: [{ $toString: "$_id" }, "$$productId"] } } },
            { $project: { vendorId: 1 } }
          ],
          as: "catalogProduct"
        }
      },
      {
        $match: {
          $or: [
            { "products.vendorId": vendorId },
            { "catalogProduct.vendorId": vendorId }
          ]
        }
      },

      // 4️⃣ Group by paymentId
      {
        $group: {
          _id: "$paymentId",              // GROUP BY paymentId
          paymentId: { $first: "$paymentId" },
          orderId: { $first: "$_id" },
          name: { $first: "$name" },
          email: { $first: "$email" },
          phoneNumber: { $first: "$phoneNumber" },
          userId: { $first: "$userId" },
          address: { $first: "$address" },
          pincode: { $first: "$pincode" },
          amount: { $first: "$amount" },
          status: { $first: "$status" },
          date: { $first: "$date" },

          // Collect vendor products
          products: { $push: "$products" }
        }
      },

      // 5️⃣ Sort latest payments first
      { $sort: { date: -1, _id: -1 } }
    ]);

    res.status(200).json(await addCustomerContactFallbacks(orders));

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// fetch all the order details for products by PaymentId(admin section)
router.get('/vendor/:vendorId/payment/:paymentId', async (req, res) => {
  try {
    const { vendorId, paymentId } = req.params;

    const orders = await OrderModal.aggregate([
      // 1️⃣ Match order by paymentId (CORRECT)
      {
        $match: { paymentId: paymentId }
      },

      // 2️⃣ Unwind products
      { $unwind: "$products" },

      // 3️⃣ Keep only vendor products
      {
        $lookup: {
          from: "products",
          let: { productId: "$products.productId" },
          pipeline: [
            { $match: { $expr: { $eq: [{ $toString: "$_id" }, "$$productId"] } } },
            { $project: { vendorId: 1 } }
          ],
          as: "catalogProduct"
        }
      },
      {
        $match: {
          $or: [
            { "products.vendorId": vendorId },
            { "catalogProduct.vendorId": vendorId }
          ]
        }
      },

      // 4️⃣ Group back
      {
        $group: {
          _id: "$_id",                 // Mongo Order ID
          paymentId: { $first: "$paymentId" },
          name: { $first: "$name" },
          email: { $first: "$email" },
          phoneNumber: { $first: "$phoneNumber" },
          userId: { $first: "$userId" },
          address: { $first: "$address" },
          amount: { $first: "$amount" },
          status: { $first: "$status" },
          date: { $first: "$date" },
          products: { $push: "$products" }
        }
      }
    ]);

    const enrichedOrders = await addCustomerContactFallbacks(orders);
    res.status(200).json(enrichedOrders[0] || null);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});







/*
router.get('/', async(req, res) =>{
    try{
        const page = parseInt(req.query.page) || 1;
        const perPage=10;
        const totalPosts = await OrderModal.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);
        const {userId} = req.query;

        if(page > totalPages){
            return res.status(404).json({message:"Page Not Found !"})
        }

        const orderList = await OrderModal.find({userId})
        .skip((page - 1 ) * perPage)
        .limit(perPage)
        .exec();

         if(!orderList){
            res.status(500).json({sucess : false})
         }
         return res.status(200).json({
            "orderList":orderList,
            "totalPages":totalPages,
            "page":page

         })
        //res.send(catregoryList);
    }catch(error){
        console.log(error);
    }
})
*/
router.get('/:id', async(req, res) =>{
    const order = await OrderModal.findById(req.params.id);

    if(!order){
        res.status(500).json({message : "The order with the given id was not found"})
    }
    return res.status(200).send(order);
})

router.delete('/:id', async(req, res) =>{
    const deleteOrder = await OrderModal.findByIdAndDelete(req.params.id);

    if(!deleteOrder){
        res.status(404).json({
            message : "The order not found", 
            success:"false"
        })
    }
     res.status(200).json({
        success:true,
        message:"Order Deleted"
        
     });
})

router.put('/:orderId', async (req, res) => {
  try {
    const order = await OrderModal.findByIdAndUpdate(
      req.params.orderId,
      { status: req.body.status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (err) {
    console.log("Cannot update", err);
    res.status(500).json({ message: "Server error" });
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
*/

  


module.exports =  router;
