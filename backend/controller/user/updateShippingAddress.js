const userModel = require("../../models/userModel");

const updateShippingAddress = async (req, res) => {
  try {
    const userId = req.userId;

    console.log(req.body.form)

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      {
        shippingAddress: req.body.form,
      },
      { new: true }
    );

    console.log(updatedUser)

    return res.json({
      success: true,
      message: "Shipping address updated successfully",
      shippingAddress: updatedUser.shippingAddress,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating shipping address",
      error: error.message,
    });
  }
};

module.exports = updateShippingAddress;
