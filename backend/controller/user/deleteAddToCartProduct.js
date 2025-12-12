const addToCartModel = require("../../models/cartProduct");

const deleteAddToCartProduct = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const addToCartProductId = req.body._id;
    const all = req.body.all;

    // console.log(currentUserId, addToCartProductId, all)

    let deleteResult;

    if (all) {
      // Delete all items of current user where isSelected is true
      deleteResult = await addToCartModel.deleteMany({
        userId: currentUserId,
        isSelected: true,
      });
    } else {
      // Delete a single item by ID
      deleteResult = await addToCartModel.deleteOne({
        _id: addToCartProductId,
      });
    }
    // console.log(deleteResult)

    res.json({
      message: all ? "All selected items removed" : "Item removed",
      error: false,
      success: true,
      deletedCount: deleteResult.deletedCount, // Number of items deleted
    });
  } catch (err) {
    res.json({
      message: err?.message || err,
      error: true,
      success: false,
    });
  }
};

module.exports = deleteAddToCartProduct;
