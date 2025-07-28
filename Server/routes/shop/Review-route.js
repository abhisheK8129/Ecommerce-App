const express = require('express')
const { addProductReview,getTheProductsReview} = require('../../Controllers/Shopping/Product-Review-Controller')

const router = express.Router()

router.post('/add',addProductReview)
router.get('/:productId',getTheProductsReview)


module.exports = router