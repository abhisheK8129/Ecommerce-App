const express = require("express");

const {
  createOrder,
  captureThePayment,
  toGetAllOrder,
  toGetTheOrderDetails,
} = require("../../Controllers/Shopping/Order-Controller");

const router = express.Router();

router.post("/create", createOrder);
router.post("/capture", captureThePayment);
router.get("/list/:userId", toGetAllOrder);
router.get("/details/:id", toGetTheOrderDetails);

module.exports = router;
