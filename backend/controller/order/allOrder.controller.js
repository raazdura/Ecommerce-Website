const orderModel = require("../../models/orderProductModel")
const userModel = require("../../models/userModel")

const allOrderController = async(request,response)=>{
    const userId = request.userId

    const user = await userModel.findById(userId)

    if(user.role !== 'ADMIN'){
        return response.status(500).json({
            message : "not access"
        })
    }

    // const AllOrder = await orderModel
    //   .find()
    //   .populate("userId") // fetch user info from userModel
    //   .sort({ createdAt: -1 });

    const allOrders = await orderModel.find().sort({ createdAt: -1 });

const ordersWithUser = await Promise.all(
  allOrders.map(async (order) => {
    const user = await userModel.findById(order.userId).select("-password"); // exclude password
    return { ...order.toObject(), user };
  })
);

      console.log(ordersWithUser)

    return response.status(200).json({
        data : ordersWithUser,
        success : true
    })

}

module.exports = allOrderController