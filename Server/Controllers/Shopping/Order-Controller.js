const paypal = require("../../helpers/paypal");
const Order = require("../../Models/Order");
const Cart = require("../../Models/Cart");
const Product = require("../../Models/Products");

const createOrder = (req, res) => {
  try {
    const {
      userId,
      cartId,
      cartList,
      addressInfo,
      orderStatus,
      paymentMethod,
      paymentStatus,
      totalAmount,
      orderDate,
      orderUpdateDate,
      paymentId,
      payerId,
    } = req.body;

    const create_payment_json = {
      intent: "sale",
      payer: {
        payment_method: "paypal",
      },
      redirect_urls: {
        return_url: `${process.env.CLIENT_BASE_URL}/shopping/paypal-return`,
        cancel_url: `${process.env.CLIENT_BASE_URL}/shopping/paypal-cancel`,
      },
      transactions: [
        {
          item_list: {
            items: cartList.map((item) => ({
              name: item.title,
              sku: item.productId,
              price: item.price.toFixed(2),
              currency: "USD",
              quantity: item.quantity,
            })),
          },
          amount: {
            currency: "USD",
            total: totalAmount.toFixed(2),
          },
          description: "description",
        },
      ],
    };

    paypal.payment.create(create_payment_json, async (error, paymentInfo) => {
      if (error) {
        console.log(error);
        return res.status(500).json({
          success: false,
          message: "Error while creating paypal payment",
        });
      } else {
        const newlyCreatedOrder = new Order({
          userId,
          cartId,
          cartList,
          addressInfo,
          orderStatus,
          paymentMethod,
          paymentStatus,
          totalAmount,
          orderDate,
          orderUpdateDate,
          paymentId,
          payerId,
        });

        await newlyCreatedOrder.save();

        const approvalURL = paymentInfo.links.find(
          (link) => link.rel === "approval_url"
        ).href;

        res.status(201).json({
          success: true,
          approvalURL,
          orderId: newlyCreatedOrder._id,
        });
      }
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: " Error Occured ",
    });
  }
};

const captureThePayment = async (req, res) => {
  try {
    const { paymentId, payerId, orderId } = req.body;
    let toFindTheOrder = await Order.findById(orderId);

    if (!toFindTheOrder) {
      return res.status(404).json({
        success: false,
        message: "No order found",
      });
    }

    toFindTheOrder.paymentStatus = "paid";
    toFindTheOrder.orderStatus = "confirmed";
    toFindTheOrder.paymentId = paymentId;
    toFindTheOrder.payerId = payerId;

    for (let item of toFindTheOrder.cartList) {
      let product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Not enough stock for this product ${product.title}`,
        });
      }


      product.totalStock  -= item.quantity;


     
      await product.save();
    }

    const getCartId = toFindTheOrder.cartId;
    await Cart.findByIdAndDelete(getCartId);

    await toFindTheOrder.save();

    res.status(200).json({
      success: true,
      message: "Order Confirmed",
      data: toFindTheOrder,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: " Error Occured ",
    });
  }
};

const toGetAllOrder = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId });

    if (!orders.length) {
      return res.status(404).json({
        success: false,
        message: "No Orders found",
      });
    }
    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "error occured",
    });
  }
};

const toGetTheOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "No Order found",
      });
    }
    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "error occured",
    });
  }
};

module.exports = {
  captureThePayment,
  createOrder,
  toGetAllOrder,
  toGetTheOrderDetails,
};
