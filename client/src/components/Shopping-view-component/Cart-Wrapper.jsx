import React from "react";
import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Button } from "../ui/button";
import CartItemsContent from "./Cart-Items-Content";
import { useNavigate } from "react-router-dom";

const CartWrapper = ({ cartItems, setOpenCartSheet }) => {
  const navigate = useNavigate();

  const totalAmount =
    cartItems && cartItems.length > 0
      ? cartItems.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;

  return (
    <SheetContent className="sm:max-w-md px-4 flex-1 overflow-auto">
      <SheetHeader>
        <SheetTitle>Your Cart</SheetTitle>
      </SheetHeader>
      <div className="mt-2 space-y-4">
        {cartItems && cartItems.length > 0
          ? cartItems.map((itemOfCart) => (
              <CartItemsContent cartItem={itemOfCart} />
            ))
          : null}
      </div>
      <div className="mt-2 space-y-4">
        <div className="flex justify-between">
          <span className="font-bold">Total</span>
          <span className="font-bold">{totalAmount}$</span>
        </div>
      </div>
      <div className="flex justify-center mb-2">
        <Button
          className="mt-2 w-[415px] h-[48px]"
          onClick={() => {
            navigate("/shopping/checkout");
            setOpenCartSheet(false);
          }}
        >
          Checkout
        </Button>
      </div>
    </SheetContent>
  );
};

export default CartWrapper;
