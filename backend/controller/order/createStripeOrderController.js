const orderModel = require("../../models/orderProductModel");
const productModel = require("../../models/productModel");
const addToCart = require("../../models/cartProduct");
const Stripe = require("stripe");
const createOrder = require("./createOrderControler");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const createStripeOrder = async (request, response) => {
  const sessionId = request.query.session_id;
  const userId = request.userId;

  console.log("Stripe Session ID: ", sessionId);
  console.log("User ID: ", userId);

  try {
    // 1. Retrieve session
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items"],
    });

    if (!session) {
      return response
        .status(400)
        .json({ success: false, message: "Invalid session ID" });
    }

    const paymentMethod = "Stripe";
    const totalAmount = session.amount_total / 100; // Convert to rupees
    console.log("Total Amount: ", totalAmount);

    // 2. Create Order with your createOrder function
    const newOrder = await createOrder(
      sessionId,
      userId,
      totalAmount,
      paymentMethod
    );

    // 3. Delete only selected items from cart
    const result = await addToCart.deleteMany({
      userId: userId,
      isSelected: true,
    });

    console.log(`${result.deletedCount} items deleted from addToCart`);

    // 4. Final response
    return response.status(200).json({
      success: true,
      message: "Order created successfully",
      newOrder,
    });

  } catch (error) {
    console.error("Stripe order creation error:", error);
    return response.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};

module.exports = createStripeOrder;
