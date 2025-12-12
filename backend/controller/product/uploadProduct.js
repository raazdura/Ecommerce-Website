const uploadProductPermission = require("../../helpers/permission")
const productModel = require("../../models/productModel")

const {validationResult} = require('express-validator')

async function UploadProductController(req,res){
    const validatorResult = validationResult(req)

    if(!validatorResult.isEmpty()) {
        return res.status(400).send({ errors: validatorResult.array() })
    }

    try{
        const sessionUserId = req.userId

        if(!uploadProductPermission(sessionUserId)){
            throw new Error("Permission denied")
        }
    
        const uploadProduct = new productModel(req.body)
        const saveProduct = await uploadProduct.save()

        res.status(201).json({
            message : "Product upload successfully",
            error : false,
            success : true,
            data : saveProduct
        })

    }catch(err){
        res.status(400).json({
            message : err.message || err,
            error : true,
            success : false
        })
    }
}

module.exports = UploadProductController