const mongoose = require('mongoose')


const orderSchema = new mongoose.Schema({
    products : {
        type : Array,
        default : []
    },
    email : {
        type : String,
        default : ""
    },
    userId : {
        ref : 'user',
        type : String,
   },
    userDetails: { 
        type: Object,
        default: {}
    },
    paymentDetails : {
        paymentId : {
            type : String,
            default : ""
        },
        payment_method_type : String,
        payment_status : {
            type : String,
            default : ""
        }
    },
    totalAmount : {
        type : Number,
        default : 0
    }
},{
    timestamps : true
})

const orderModel = mongoose.model('order',orderSchema)

module.exports = orderModel