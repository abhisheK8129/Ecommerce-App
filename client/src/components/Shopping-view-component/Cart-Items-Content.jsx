import React from "react";
import { Button } from "../ui/button";
import { BrickWallFire, Minus, Plus, Trash } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toDeleteTheCart, toUpdateTheCart } from "@/Store/shopping/Cart-slice";
import { toast } from "sonner";

const CartItemsContent = ({ cartItem }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { cartList } = useSelector((state) => state.shopCart);
  const { shoppingListProducts } = useSelector((state) => state.shopProduct);

  function handleDelete(getCartItem) {
    dispatch(
      toDeleteTheCart({ userId: user?.id, productId: getCartItem?.productId })
    ).then((data) => {
      if (data?.payload?.success) {
        toast("Item deleted successfully");
      }
    });
  }


  

  function handleUpdateQuantity(getTheCartItems, typeOfAction) {

    if (typeOfAction === "plus") {
      let getCartList = cartList.items || [];

      if (getCartList.length) {
        const indexOfCurrentCartList = getCartList.findIndex(
          (item) => item.productId === getTheCartItems?.productId
        );

        const getCurrentProductIndex = shoppingListProducts.findIndex(
          (products) => products._id === getTheCartItems?.productId
        );

        const getTotalStock = shoppingListProducts[getCurrentProductIndex].totalStock
        if (indexOfCurrentCartList > -1) {
          const getQuantity = getCartList[indexOfCurrentCartList].quantity;
          if (getQuantity === getTotalStock) {
            toast(`Product is out of stock`, {
              style: {
                backgroundColor: "#EA2F14 ",
                color: "white",
                border: "none",
              },
            });
            return;
          }
        }
      }
    }

  
  
    dispatch(
      toUpdateTheCart({
        userId: user?.id,
        productId: getTheCartItems?.productId,
        quantity:
          typeOfAction === "plus"
            ? getTheCartItems?.quantity + 1
            : getTheCartItems?.quantity - 1,
      })
    ).then((data) => {
      if (data.payload.success) {
        toast("Product added successfully");
      }
    });
  }

  return (
    <div className="flex items-center justify-between space-x-4">
      <img
        src={cartItem?.image}
        alt={cartItem?.title}
        className="w-20 h-20 rounded-2xl object-cover"
      />
      <div className="flex-1">
        <h3 className="font-extrabold">{cartItem?.title}</h3>
        <div className="flex items-center mt-1 gap-2">
          <Button
            variant="outline"
            className="w-8 h-8 cursor-pointer rounded-full"
            size="icon"
            onClick={() => handleUpdateQuantity(cartItem, "minus")}
            disabled={cartItem?.quantity === 1}
          >
            <Minus className="w-4 h-4" />
            <span className="sr-only">Decrease</span>
          </Button>
          <BrickWallFire />
          <span className="font-semibold">{cartItem.quantity}</span>
          <Button
            variant="outline"
            size="icon"
            className="w-8 h-8 cursor-pointer rounded-full"
            onClick={() => handleUpdateQuantity(cartItem, "plus")}
          >
            <Plus className="w-4 h-4" />
            <span className="sr-only">Increase</span>
          </Button>
        </div>
      </div>
      <div>
        <span className="font-bold">
          {cartItem?.salePrice > 0
            ? cartItem?.salePrice * cartItem?.quantity
            : cartItem?.price * cartItem?.quantity.toFixed(2)}{" "}
          $
        </span>
      </div>
      <div>
        <Trash
          onClick={() => handleDelete(cartItem)}
          className="cursor-pointer"
          size={18}
        />
      </div>
    </div>
  );
};

export default CartItemsContent;
