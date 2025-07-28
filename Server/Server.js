require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRouter = require("./routes/auth/auth-route");
const adminProductRouter = require("./routes/admin/product-routes");
const adminOrderRouter = require("././routes/admin/order-routes");
const shoppingProductRouter = require("././routes/shop/Product-route");
const shoppingCartRouter = require("././routes/shop/Cart-routes");
const shoppingAddressRouter = require("././routes/shop/Address-route");
const shoppingOrderRouter = require("././routes/shop/Shop-route");
const searchRouter = require("././routes/shop/Search-route");
const reviewRouter = require("././routes/shop/Review-route");
const featureRouter = require("././routes/common/Feature-route");



mongoose
  .connect(
  process.env.MONGODB_URL
  )
  .then(() => console.log("Connected to the database"))
  .catch((error) => console.log(error));
const app = express();
const port = process.env.PORT || 7900;

app.use(
  cors({
    origin: process.env.CLIENT_BASE_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/admin/products", adminProductRouter);
app.use("/api/admin/orders", adminOrderRouter);
app.use("/api/shopping/products", shoppingProductRouter);
app.use("/api/shopping/cart", shoppingCartRouter);
app.use("/api/shopping/address", shoppingAddressRouter);
app.use("/api/shopping/order", shoppingOrderRouter);
app.use("/api/shopping/search", searchRouter);
app.use("/api/shopping/review", reviewRouter);
app.use("/api/common/feature", featureRouter);

app.listen(port, () => console.log(`Server is running on the port no ${port}`));
