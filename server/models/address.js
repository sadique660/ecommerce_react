 const mongoose = require('mongoose');

 const addressSchema = mongoose.Schema({
    fullName : {
        type : String,
        required:true
    },
    country : {
        type : String,
        required:true
    },
    addressLine1 : {
        type : String,
        required:true
    },
    addressLine2 : {
        type : String,
        required:true
    },
    city : {
        type : String,
        required:true
    },
    state : {
        type : String,
        required:true
    },
    pincode : {
        type : String,
        required:true
    },
    phoneNumber: {
        type: String,
        default: ''
    },
    email: {
        type: String,
        default: ''
    },
    
    customerId:{
        type : String,
        required:true   
    }
    
    
 })

 // for creating virtual id in mongodb
 addressSchema.virtual('id').get(function (){
    return this._id.toHexString();
 })
 addressSchema.set('toJSON', {
    virtuals: true,
 })
 exports.AddressModal = mongoose.model('Address', addressSchema);
 exports.addressSchema = addressSchema;
