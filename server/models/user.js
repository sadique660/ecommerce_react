 const mongoose = require('mongoose');

 const userSchema = mongoose.Schema({
    name : {
        type : String,
        required:true
    },
    email : {
        type : String,
        required:true,
        unique:true
    },
    phone : {
        type : String,
        required:true
    },
    
    
    password : {
        type : String,
        required:true
    }

 })

 // for creating virtual id in mongodb
 userSchema.virtual('id').get(function (){
    return this._id.toHexString();
 })
 userSchema.set('toJSON', {
    virtuals: true,
 })
 exports.UserModal = mongoose.model('User', userSchema);
 exports.userSchema = userSchema;