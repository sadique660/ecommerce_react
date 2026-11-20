 const mongoose = require('mongoose');

 const orderSchema = mongoose.Schema({
    name : {
        type : String,
        required:true
    },
    
    phoneNumber: {
        type : Number
        },
    
    address : {
        type : String,
        required:true
    },
    pincode : {
        type : Number,
        required:true
    },
    amount : {
        type : Number,
        required:true
    },
    paymentId : {
        type : String,
        required:true
    },
    checkoutId: { type: String, index: true },
    email : {
        type : String,
        default: ''
    },
    userId : {
        type : String,
        required:true
    },
    products : [
        {
            productId:{
                type:String
            },
            variantId:{ type:String, default:'' },
            variantLabel:{ type:String, default:'' },
            productTitle:{
                type: String
            },
            quantity:{
                type: Number

            },
            price:{
                type: Number
            },
            image:{
                type: String
            },
            total:{
                type: Number
            },
            vendorId:{
                type:String
            },
            status: { type: String },
            statusHistory: [{
                status: { type: String, required: true },
                updatedAt: { type: Date, default: Date.now },
            }],
        }
    ],
    status:{
        type:String,
        default:"pending"

    },
    date : {
        type : Date,
        default:Date.now
    },

 })

 // for creating virtual id in mongodb
 orderSchema.virtual('id').get(function (){
    return this._id.toHexString();
 })
 orderSchema.set('toJSON', {
    virtuals: true,
 })
 exports.OrderModal = mongoose.model('Order', orderSchema);
 exports.orderSchema = orderSchema;
