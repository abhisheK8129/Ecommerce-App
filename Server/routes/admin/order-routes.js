const express = require("express");

const {
    toGetTheAllOrderByTheUser,
    toGetTheOrderDetailsForAdmin,
    updateOrderController
} = require("../../Controllers/admin/order-controller");

const router = express.Router();


router.get('/get',toGetTheAllOrderByTheUser)
router.get('/details/:id',toGetTheOrderDetailsForAdmin)
router.put('/update/:id',updateOrderController)

module.exports = router;
