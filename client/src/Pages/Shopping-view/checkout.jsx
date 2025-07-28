import React, { useState } from "react";
import CustomerAddress from "@/components/Shopping-view-component/Address";
import { useDispatch, useSelector } from "react-redux";
import CartItemsContent from "@/components/Shopping-view-component/Cart-Items-Content";
import checkoutImg from "../../assets/Account/Checkout/checkout.jpg";
import { Button } from "@/components/ui/button";
import { createNewOrder } from "@/Store/shopping/Order-slice";
import { toast } from "sonner";


const ShoppingCheckoutPage = () => {
  const { cartList } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const dispatch = useDispatch();
  const [isPaymentStart, setIsPaymentStart] = useState(false);
  const { approvalURL } = useSelector((state) => state.ShoppingOrder);

  const totalAmount =
    cartList && cartList.items && cartList.items.length > 0
      ? cartList.items.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;

  function handleInitiatePaypalPayment() {
    if(currentSelectedAddress === null){
      toast('Please select one address',{
        style: {
          backgroundColor: 'blue'
        }
      })
      return
    }
      if(cartList.length === 0){
        toast('Your cart is empty. Please add some prodcuts in your cart.',{
          style:{
            backgroundColor:'black',
            color: "white"
          }
        })
        return
      }
    const orderData = {
      userId: user?.id,
      cartId: cartList?._id,
      cartList: cartList.items.map((singleItems) => ({
        productId: singleItems?.productId,
        title: singleItems?.title,
        image: singleItems?.image,
        price:
          singleItems?.salePrice > 0
            ? singleItems?.salePrice
            : singleItems.price,
        quantity: singleItems?.quantity,
      })),
      addressInfo: {
        addressId: currentSelectedAddress?._id,
        address: currentSelectedAddress?.address,
        city: currentSelectedAddress?.city,
        pincode: currentSelectedAddress?.pincode,
        phoneNo: currentSelectedAddress?.phoneNo,
        country: currentSelectedAddress?.country,
      },
      orderStatus: "pending",
      paymentMethod: "paypal",
      paymentStatus: "pending",
      totalAmount: totalAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
      paymentId: "",
      payerId: "",
    };

    

    dispatch(createNewOrder(orderData)).then((data) => {
      
      if (data?.payload?.success) {
        setIsPaymentStart(true);
      } else {
        setIsPaymentStart(false);
      }
    });
  }

  if (approvalURL) {
    window.location.href = approvalURL;
  }

  return (
    <div className="flex flex-col bg-checkout ">
      <div className="relative h-[300px] w-full overflow-hidden">
        <img
          src={checkoutImg}
          className="h-full  w-full object-cover object-center"
        />
      </div>
      <div className="grid sm:grid-cols-2 grid-cols-1 m-5 gap-5">
        <CustomerAddress
          setCurrentSelectedAddress={setCurrentSelectedAddress}
          selectedId={currentSelectedAddress}
        />
        <div className="flex flex-col gap-5">
          {cartList && cartList.items && cartList.items.length > 0
            ? cartList.items.map((cartItems) => (
                <CartItemsContent cartItem={cartItems} />
              ))
            : null}
          <div className="mt-2 space-y-4">
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">{totalAmount}$</span>
            </div>
          </div>
          <div className="mt-4">
            <Button className="w-full" onClick={handleInitiatePaypalPayment}>
              {
                isPaymentStart ? "Processing Paypal Payment..." : "Checkout with Paypal"
              }
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCheckoutPage;
