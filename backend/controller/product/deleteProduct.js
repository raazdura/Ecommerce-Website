const productModel = require("../../models/productModel");

const deleteProduct = async (req, res) => {
  try {
    const productId = req.body._id;

    if (!productId) {
      return res.json({
        message: "Product ID is required",
        error: true,
        success: false,
      });
    }

    const checkProduct = await productModel.findById(productId);
    if (!checkProduct) {
      return res.json({
        message: "Product not found",
        error: true,
        success: false,
      });
    }

    const deleted = await productModel.deleteOne({ _id: productId });

    if (deleted.deletedCount === 1) {
      return res.json({
        message: "Product Deleted",
        error: false,
        success: true,
        data: deleted,
      });
    }

    return res.json({
      message: "Unable to delete product",
      error: true,
      success: false,
    });

  } catch (err) {
    res.json({
      message: err?.message || err,
      error: true,
      success: false,
    });
  }
};

module.exports = deleteProduct;
