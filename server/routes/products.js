const {Category} = require('../models/category.js');
const {Subcategory} = require('../models/subcategory.js');
const {Product} = require('../models/products.js');
const express = require('express');
const router = express.Router();
const dotenv = require('dotenv')
dotenv.config();
const cloudinary = require('cloudinary');
const pLimit = require('p-limit');

const normalizeVariants = (variants = []) => (Array.isArray(variants) ? variants : [])
    .map((variant) => ({
        ...(variant._id ? { _id: variant._id } : {}),
        label: String(variant.label || '').trim(),
        isDefault: Boolean(variant.isDefault),
        price: Number(variant.price) || 0,
        discountPrice: Number(variant.discountPrice) || 0,
        countInStock: Math.max(0, Number(variant.countInStock) || 0),
    }))
    .filter((variant) => variant.label && variant.price >= 0)
    .map((variant, index, all) => ({ ...variant, isDefault: all.some((item) => item.isDefault) ? variant.isDefault : index === 0 }));

const productVariantSummary = (variants) => {
    if (!variants.length) return {};
    const defaultVariant = variants.find((variant) => variant.isDefault) || variants[0];
    return {
        price: defaultVariant.price,
        discountPrice: defaultVariant.discountPrice,
        countInStock: variants.reduce((total, variant) => total + variant.countInStock, 0),
    };
};

cloudinary.config({

    cloud_name : process.env.CLOUDINARY_NAME,
    api_key : process.env.CLOUDINARI_API_KEY,
    api_secret : process.env.CLOUDINARI_SECRETE_KEY
    //CLOUDINARY_URL: "cloudinary:613818513444238:MAE1Ydd9fIJ87f9d4Bgm70NPDx8@dwk0iqh83"
    
});

// Upload only non-empty image sources and let failures reach the route handler.
// A rejected Cloudinary upload must never turn into an undefined URL.
const uploadProductImages = async (images = []) => {
    if (!Array.isArray(images)) throw new Error('Images must be an array');
    const sources = images.filter((image) => typeof image === 'string' && image.trim());
    if (!sources.length) throw new Error('Add at least one product image');
    const limit = pLimit(3);
    const results = await Promise.all(sources.map((image) => limit(() =>
        cloudinary.uploader.upload(image, { folder: 'products' })
    )));
    return results.map((result) => result.secure_url);
};




//get the All Product details 
router.get('/', async(req, res) =>{
            
            const page = parseInt(req.query.page) || 1;
            const perPage=20;
            const totalPosts = await Product.countDocuments();
            const totalPages = Math.ceil(totalPosts / perPage);
            
    
            if(page > totalPages && req.query.categoryName===undefined && req.query.categoryId===undefined && req.query.subCategoryId===undefined){
                return res.status(404).json({message:"Page Not Found !"})
            }

            let productList=[];
            // fetching all products with category name
            if(req.query.categoryName!==undefined){
                productList= await Product.find({categoryName:req.query.categoryName}).populate("category subCat");
            }
            // fetching all products by category document id
            else if(req.query.categoryId!==undefined){
                productList= await Product.find({category:req.query.categoryId}).populate("category subCat");
            }
            // fetching all products with sub category id
            else if(req.query.subCategoryId!==undefined){
                productList= await Product.find({subCategoryId:req.query.subCategoryId}).populate("category subCat");
            }            
            else{
                 productList = await Product.find().populate("category subCat")
            .skip((page - 1 ) * perPage)
            .limit(perPage)
            .exec();

            }
            /*
            
            if(req.query.subCategoryId!==undefined){
                productList= await Product.find({subCategoryId:req.query.subCategoryId}).populate("category subCat");
            }else{
                 productList = await Product.find().populate("category subCat")
            .skip((page - 1 ) * perPage)
            .limit(perPage)
            .exec();

            } */
    
    if(!productList){
        res.status(500).json({sucess : false})
    }
     return res.status(200).json({
            "productList":productList,
            "totalPages":totalPages,
            "page":page

         })
})

// get all the product where isFeatured = true
router.get('/featured', async(req, res) =>{
    

        const productList = await Product.find({isFeatured:true})
        if(!productList){
            res.status(500).json({sucess : false})
        }
        return res.status(200).json(productList);

})
/*
router.get('/:vendorId', async (req, res) => {
  try {
    const { vendorId } = req.params;

    const productList = await Product.find({ vendorId });

    if (productList.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No products found for this vendor',
      });
    }

    return res.status(200).json(productList);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

*/
router.get('/:vendorId', async (req, res) => {

            const { vendorId } = req.params;
            const page = parseInt(req.query.page) || 1;
            const perPage=20;
            const totalPosts = await Product.countDocuments({ vendorId });
            const totalPages = Math.ceil(totalPosts / perPage);
            
    
            if(totalPages > 0 && page > totalPages){
                return res.status(404).json({message:"Page Not Found !"})
            }

            let productList=[];
            // fetching all products with category name
            if(req.query.categoryName!==undefined){
                productList= await Product.find({categoryName:req.query.categoryName}).populate("category subCat");
            }
            // fetching all products with sub category id
            else if(req.query.subCategoryId!==undefined){
                productList= await Product.find({subCategoryId:req.query.subCategoryId}).populate("category subCat");
            }            
            else{
                 productList = await Product.find({vendorId}).populate("category subCat")
            .skip((page - 1 ) * perPage)
            .limit(perPage)
            .exec();

            }
           
    
    if(!productList){
        res.status(500).json({sucess : false})
    }
     return res.status(200).json({
            "productList":productList,
            "totalPages":totalPages,
            "page":page

         })
})



//get the product detail by id
router.get('/product/:id', async (req, res) => {
    try {
        const product = await Product
            .findById(req.params.id)
            .populate("category subCat");

        if (!product) {
            return res.status(404).json({
                message: "The Product with the given id was not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});



// insert product into database
router.post('/create', async(req, res) =>{

    try{    
        const category = await Category.findById(req.body.category);
        if(!category){
            return res.status(404).send("Invalid Category");
        }
        
         const subcategory = await Subcategory.findById(req.body.subCat);
         if(!subcategory){
            return res.status(404).send("Invalid Sub Category");
         } 
       
        

        const imgurl = await uploadProductImages(req.body.images);

    

    const variants = normalizeVariants(req.body.variants);
    const variantSummary = productVariantSummary(variants);
    let product = new Product({
        name: req.body.name,
        description: req.body.description,
        images: imgurl,
        brand: req.body.brand,
        price: variantSummary.price ?? req.body.price,
        discountPrice: variantSummary.discountPrice ?? req.body.discountPrice,
        categoryName:req.body.categoryName,
        subCategoryId:req.body.subCategoryId,
        category: req.body.category,
        subCat: req.body.subCat,
        countInStock: variantSummary.countInStock ?? req.body.countInStock,
        rating: req.body.rating,
        isFeatured: req.body.isFeatured,
        discount: req.body.discount,
        productRAMS: req.body.productRAMS,
        productSIZE: req.body.productSIZE,
        productWEIGHT: req.body.productWEIGHT,
        variants,
        vendorId:req.body.vendorId

        
        
    });
    

    product = await product.save();
    if(!product){
        res.status(500).json({
            error:err,
            success:false,

        })
    }

    res.status(201).json(product);
    }catch(err){
            console.error("Product image upload/create failed:", err);
            return res.status(500).json({ success: false, message: err.message || 'Product could not be created' });
        }
   
});

//Delete the product by id
router.delete('/:id', async(req, res) =>{
    const deleteProduct = await Product.findByIdAndDelete(req.params.id);

    if(!deleteProduct){
        res.status(404).json({
            message : "The Product not found", 
            success:"false"
        })
    }
     res.status(200).json({
        success:true,
        message:"Product Deleted"
        
     });
})


// Update category
router.put('/product/:id', async(req, res) =>{

   try{    
        const imgurl = await uploadProductImages(req.body.images);
    

    

     const variants = normalizeVariants(req.body.variants);
     const variantSummary = productVariantSummary(variants);
     const updateFields = {
        name: req.body.name,
        description: req.body.description,
        images: imgurl,
        brand: req.body.brand,
        price: variantSummary.price ?? req.body.price,
        discountPrice: variantSummary.discountPrice ?? req.body.discountPrice,
        categoryName:req.body.categoryName,
        subCategoryId:req.body.subCategoryId,
        category: req.body.category,
        subCat: req.body.subCat,
        countInStock: variantSummary.countInStock ?? req.body.countInStock,
        rating: req.body.rating,
        isFeatured: req.body.isFeatured,
        discount: req.body.discount,
        productRAMS: req.body.productRAMS,
        productSIZE: req.body.productSIZE,
        productWEIGHT: req.body.productWEIGHT,
     };
     if (Array.isArray(req.body.variants)) updateFields.variants = variants;

     const productUpdate = await Product.findByIdAndUpdate(
        req.params.id,
        updateFields,
        {
            new: true
        }
    );
    

    if(!productUpdate){
        res.status(500).json({
            message:"Product cannot be updated",
            success:false
        })
    }
   
    res.send(productUpdate);

    }catch(err){
            console.error("Product image upload/update failed:", err);
            return res.status(500).json({ success: false, message: err.message || 'Product could not be updated' });
        }
})

//update stock when order place any product
router.put('/product/:productId/stock', async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    const { variantId } = req.body;
    const stockFilter = { _id: productId, countInStock: { $gte: quantity } };
    const stockUpdate = { $inc: { countInStock: -quantity } };
    if (variantId) {
      stockFilter.variants = { $elemMatch: { _id: variantId, countInStock: { $gte: quantity } } };
      stockUpdate.$inc['variants.$.countInStock'] = -quantity;
    }
    const updatedProduct = await Product.findOneAndUpdate(stockFilter, stockUpdate, { new: true });

    if (!updatedProduct) {
      return res.status(400).json({
        message: "Product not found or insufficient stock"
      });
    }

    res.status(200).json({
      message: "Stock updated successfully",
      countInStock: updatedProduct.countInStock
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



module.exports = router;
