const mongoose = require('mongoose')


const AddressSchema = new mongoose.Schema({
    userId: String,
    address: String,
    city: String,
    pincode: String,
    phoneNo: String,
    country: String,
    landmark: String,

}, {timestamps: true})


module.exports = mongoose.model('Address',AddressSchema)