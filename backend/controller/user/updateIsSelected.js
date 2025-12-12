const addToCartModel = require("../../models/cartProduct");

const updateIsSelected = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const addToCartProductId = req?.body?._id;
    const all = req.body.all; // true / false
    const isSelected = req.body.isSelected;

    // console.log(addToCartProductId, all, isSelected)

    let updated;

    if (all) {
      updated = await addToCartModel.updateMany(
        { userId: currentUserId },
        { isSelected: isSelected }
      );
      console.log("AddtoCart: ", isSelected ? "All items selected" : "All items deselected");
    } else {
      const item = await addToCartModel.findById(addToCartProductId);
      if (!item) throw new Error("Cart item not found");

      updated = await addToCartModel.updateOne(
        { _id: addToCartProductId },
        { isSelected: isSelected }
      );
    console.log("AddtoCart: Item selection toggled of an item")
    }
    // console.log(updated)

    res.json({
      message:
        all === 0
          ? "Item selection toggled"
          : all === 1
          ? "All items selected"
          : "All items deselected",
      error: false,
      success: true,
      data: updated,
    });
  } catch (err) {
    res.json({
      message: err?.message || err,
      error: true,
      success: false,
    });
  }
};

module.exports = updateIsSelected;
