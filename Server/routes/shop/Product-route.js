const express = require('express')
const router = express.Router()
const {
getTheFilteredProducts,
productsDetails
} = require('../../Controllers/Shopping/shop-product-controller')


router.get('/get',getTheFilteredProducts)
router.get('/get/:id',productsDetails)

module.exports = router;