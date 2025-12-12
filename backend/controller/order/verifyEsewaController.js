const dotenv = require("dotenv");
const CryptoJS = require("crypto-js");
const addToCart = require("../../models/cartProduct");
const createOrder = require("../order/createOrderControler");

dotenv.config();

const verifyEsewa = async (req, res) => {
  const data = req.query.data;
  console.log("Encoded eSewa data:", data);

  // Decode Base64 data
  let decodedString = Buffer.from(data, "base64").toString("utf-8");
  decodedString = JSON.parse(decodedString);
  console.log("Decoded data:", decodedString);

  switch (decodedString.status) {
    case "COMPLETE":
      try {
        // Step 1: Generate signature string
        const message = `transaction_code=${decodedString.transaction_code},status=${decodedString.status},total_amount=${decodedString.total_amount},transaction_uuid=${decodedString.transaction_uuid},product_code=${decodedString.product_code},signed_field_names=${decodedString.signed_field_names}`;

        // Step 2: Create HMAC Hash
        const hash = CryptoJS.HmacSHA256(message, process.env.ESEWASECRET);
        const hashInBase64 = CryptoJS.enc.Base64.stringify(hash);

        // Step 3: Compare hash
        if (hashInBase64 !== decodedString.signature) {
          console.log("❌ Signature mismatch!");
          throw "Hash value not matched";
        }

        console.log("✅ Signature Verified");

        const userId = req.userId;

        // Step 4: Create order using your final createOrder()
        const newOrder = await createOrder(
          decodedString.transaction_code, // payment ID
          userId,
          decodedString.total_amount,
          "eSewa"
        );

        console.log("Order created:", newOrder?._id);

        // Step 5: Delete cart items (selected ones)
        const deleted = await addToCart.deleteMany({
          userId: userId,
          isSelected: true,
        });

        console.log(`${deleted.deletedCount} selected items deleted from Cart`);

        // Step 6: Redirect success
        return res.redirect(`${process.env.FRONTEND_URL}/success/esewa`);
      } catch (error) {
        console.log("❌ Error occurred", error);
        return res.redirect(`${process.env.FRONTEND_URL}/cancel`);
      }

    case "PENDING":
      return res.redirect(`${process.env.FRONTEND_URL}/pending`);

    case "FULL_REFUND":
      return res.redirect(`${process.env.FRONTEND_URL}/refund`);

    case "CANCELED":
      return res.redirect(`${process.env.FRONTEND_URL}/cancel`);
  }
};

module.exports = verifyEsewa;
