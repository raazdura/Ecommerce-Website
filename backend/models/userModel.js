const mongoose = require('mongoose')


const userSchema = new mongoose.Schema({
    name : String,
    email : {
        type : String,
        unique : true,
        required : true
    },
    password : String,
    profilePic : String,
    role : String,
    shippingAddress: {
      name: { type: String, default: "" },
      phone: { type: String, default: "" },
      tag: { type: String, default: "" }, // e.g. HOME, OFFICE
      address: { type: String, default: "" },
      extra: { type: String, default: "" }, // optional extra info
    },
},{
    timestamps : true
})


const userModel =  mongoose.model("user",userSchema)


module.exports = userModel