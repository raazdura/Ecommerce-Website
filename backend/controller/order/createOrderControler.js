const orderModel = require("../../models/orderProductModel");
const productModel = require("../../models/productModel");
const userModel = require("../../models/userModel");
const addToCart = require("../../models/cartProduct");

const createOrder = async (id, userId, totalAmount, paymentMethod) => {
  console.log(id, userId, totalAmount, paymentMethod);

  try {
    // Fetch user
    const userDetails = await userModel.findById(userId).lean();
    if (!userDetails) throw new Error("User not found");

    // Fetch cart items
    const orderItems = await addToCart.find({
      userId,
      isSelected: true,
    });

    console.log("Order items:", orderItems);

    // Fetch product details for each item
    const productDetails = await Promise.all(
      orderItems.map(async (item) => {
        const product = await productModel.findById(item.productId).lean();

        if (!product) return null;

        return {
          ...product,
          quantity: item.quantity,
        };
      })
    );
    console.log("Product Details :", productDetails);

    const filteredProductDetails = productDetails.filter(Boolean);
    console.log("filtered Product Details :", filteredProductDetails);

    const orderData = {
      products: filteredProductDetails,
      email: userDetails.email,
      userId: userDetails._id,
      userDetails,
      paymentDetails: {
        paymentId: id,
        payment_method_type: paymentMethod,
        payment_status: paymentMethod === "cod" ? "unpaid" : "paid",
      },
      totalAmount,
    };

    const newOrder = await orderModel.create(orderData);
    console.log("Order created:", newOrder._id);

    return newOrder;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

module.exports = createOrder;
