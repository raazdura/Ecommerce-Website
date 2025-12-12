const uploadProductPermission = require("../../helpers/permission");
const productModel = require("../../models/productModel");

const {validationResult} = require('express-validator')

async function updateProductController(req, res) {
  const validatorResult = validationResult(req);

  if (!validatorResult.isEmpty()) {
    return res.status(400).send({ errors: validatorResult.array() });
  }

  try{

      if(!uploadProductPermission(req.userId)){
          throw new Error("Permission denied")
      }

      const { _id, ...resBody} = req.body

      const updateProduct = await productModel.findByIdAndUpdate(_id,resBody)

      res.json({
          message : "Product update successfully",
          data : updateProduct,
          success : true,
          error : false
      })

  }catch(err){
      res.status(400).json({
          message : err.message || err,
          error : true,
          success : false
      })
  }
}

module.exports = updateProductController;
