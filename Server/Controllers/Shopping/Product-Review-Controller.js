const Orders = require("../../Models/Order");
const Product = require("../../Models/Products");
const ProductReview = require("../../Models/Review");

const addProductReview = async (req, res) => {
  try {
    const { productId, userId, username, reviewMessage, reviewValue, title } =
      req.body;

    const order = await Orders.findOne({
      userId,
      "cartList.productId": productId,
      orderStatus: "confirmed",
    });

    console.log(order)

    if (!order) {
      return res.status(403).json({
        success: false,
        message: "First you need to purchase the product before reviewing it",
      });
    }

    const checkExistingReview = await ProductReview.findOne({
      productId,
      userId
    })

    if(checkExistingReview){
      return res.status(400).json({
        success: false,
        message: "You already reviewed this product"
      })
    }
    

    const newReview = new ProductReview({
      productId,
      userId,
      username,
      reviewMessage,
      reviewValue,
      title,
    });
    await newReview.save();

    const reviews = await ProductReview.find({ productId });
    const totalReview = reviews.length;
    const averageReview =
      reviews.reduce((sum, reviewItem) => sum + reviewItem.reviewValue, 0) /
      totalReview;

    await Product.findByIdAndUpdate(productId, { averageReview });

    res.status(201).json({
      success: true,
      data: newReview,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Got some error",
    });
  }
};

const getTheProductsReview = async (req, res) => {
  try {
    const { productId } = req.params;

    const reviews = await ProductReview.find({ productId });
    res.status(200).json({
      success: true,
      data: reviews,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Got some error",
    });
  }
};

module.exports = { addProductReview, getTheProductsReview };
