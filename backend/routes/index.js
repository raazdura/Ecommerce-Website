const express = require('express')
const router = express.Router()
const { checkSchema } = require('express-validator')
const { createUserValidationSchema, signInUserValidationSchema, productDetailsValidationSchema } = require('../utils/vlidationSchemas.mjs')

const userSignUpController = require("../controller/user/userSignUp")
const userSignInController = require('../controller/user/userSignIn')
const userDetailsController = require('../controller/user/userDetails')
const authToken = require('../middleware/authToken')
const userLogout = require('../controller/user/userLogout')
const allUsers = require('../controller/user/allUsers')
const updateUser = require('../controller/user/updateUser')
const UploadProductController = require('../controller/product/uploadProduct')
const getProductController = require('../controller/product/getProduct')
const updateProductController = require('../controller/product/updateProduct')
const getCategoryProduct = require('../controller/product/getCategoryProductOne')
const getCategoryWiseProduct = require('../controller/product/getCategoryWiseProduct')
const getProductDetails = require('../controller/product/getProductDetails')
const deleteProduct = require('../controller/product/deleteProduct')
const addToCartController = require('../controller/user/addToCartController')
const countAddToCartProduct = require('../controller/user/countAddToCartProduct')
const addToCartViewProduct  = require('../controller/user/addToCartViewProduct')
const updateAddToCartProduct = require('../controller/user/updateAddToCartProduct')
const deleteAddToCartProduct = require('../controller/user/deleteAddToCartProduct')
const searchProducts = require('../controller/product/searchController')
const filterProductController = require('../controller/product/filterProduct')
const paymentController = require('../controller/order/paymentController')
const webhooks = require('../controller/order/webhook')
const orderController = require('../controller/order/order.controller')
const allOrderController = require('../controller/order/allOrder.controller')
const verifyEsewa = require('../controller/order/verifyEsewaController')
const createStripeOrder = require('../controller/order/createStripeOrderController')

const getSimilarProducts = require('../controller/product/contantBasedRecommendation')

const updateIsSelected = require('../controller/user/updateIsSelected')
const updateShippingAddress = require('../controller/user/updateShippingAddress')

router.post("/signup", checkSchema(createUserValidationSchema), userSignUpController)
router.post("/signin", checkSchema(signInUserValidationSchema), userSignInController)

router.get("/user-details",authToken,userDetailsController)
router.get("/userLogout",userLogout)

//admin panel 
router.get("/all-user",authToken,allUsers)
router.post("/update-user",authToken,updateUser)

//product
router.post("/upload-product", authToken, checkSchema(productDetailsValidationSchema),UploadProductController)
router.get("/get-product",getProductController)
router.post("/update-product", authToken,  checkSchema(productDetailsValidationSchema),updateProductController)
router.get("/get-categoryProduct",getCategoryProduct)
router.post("/category-product",getCategoryWiseProduct)
router.post("/product-details",getProductDetails)
router.get("/search",searchProducts)
router.post("/filter-product",filterProductController)
router.get("/:productId/recommendations",getSimilarProducts)
router.post("/delete-product",authToken,deleteProduct)


//user add to cart
router.post("/addtocart",authToken,addToCartController)
router.get("/countAddToCartProduct",authToken,countAddToCartProduct)
router.get("/view-card-product",authToken,addToCartViewProduct)
router.post("/update-cart-product",authToken,updateAddToCartProduct)
router.post("/delete-cart-product",authToken,deleteAddToCartProduct)
router.post("/update-is-selected",authToken,updateIsSelected)
router.post("/update-shipping-address",authToken,updateShippingAddress)



//payment and order
router.post('/checkout',authToken,paymentController)
router.post('/webhook',webhooks) // /api/webhook
router.get("/order-list",authToken,orderController)
router.get("/all-order",authToken,allOrderController)
router.get("/verify-esewa",authToken,verifyEsewa)
router.get("/create-stripe-Order",authToken,createStripeOrder);







module.exports = router