const mongoose = require("mongoose");

const ProductsReviewSchema = new mongoose.Schema(
  {
    productId: String,
    userId: String,
    username: String,
    reviewMessage: String,
    reviewValue: Number,
    title: String
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ProductReview", ProductsReviewSchema);
