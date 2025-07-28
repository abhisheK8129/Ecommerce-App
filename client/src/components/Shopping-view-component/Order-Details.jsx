import React from "react";
import { DialogContent } from "../ui/dialog";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { useSelector } from "react-redux";

const ShoppingOrderDetails = ({ orderDetails }) => {
  const { user } = useSelector((state) => state.auth);

  return (
    <DialogContent className="sm:max-w-[600px] h-full  overflow-scroll">
      <div className="grid gap-7 mt-6">
        {/* OrderPary */}
        <div className="grid gap-2">
          <div className="flex justify-between items-center">
            <p className="font-bold">Order Id</p>
            <Label>{orderDetails?._id}</Label>
          </div>
          <div className="flex justify-between items-center">
            <p className="font-bold">Order Date</p>
            <Label>{orderDetails?.orderDate.split("T")[0]}</Label>
          </div>
          <div className="flex justify-between items-center">
            <p className="font-bold">Order Time</p>
            <Label>{orderDetails?.orderDate.split("T")[1]}</Label>
          </div>
          <div className="flex justify-between items-center">
            <p className="font-bold">Payment Method</p>
            <Label>{orderDetails?.paymentMethod}</Label>
          </div>
          <div className="flex justify-between items-center">
            <p className="font-bold">Payment Status</p>
            <Label>{orderDetails?.paymentStatus}</Label>
          </div>
          <div className="flex justify-between items-center">
            <p className="font-bold">Order Status</p>
            <Label>
              <Badge
                className={`px-4 py-1 ${
                  orderDetails?.orderStatus === "confirmed"
                    ? "bg-green-500"
                    : orderDetails?.orderStatus === "rejected"
                    ? "bg-red-500"
                    : orderDetails?.orderStatus === "inShipping"
                    ? "bg-blue-700"
                    : orderDetails?.orderStatus === "pending"
                    ? "bg-fuchsia-800"
                    : "bg-yellow-400"
                }`}
              >
                {orderDetails?.orderStatus}
              </Badge>
            </Label>
          </div>
          <div className="flex justify-between items-center">
            <p className="font-bold">Order Price</p>
            <Label>{orderDetails?.totalAmount}</Label>
          </div>
        </div>
        <Separator />

        {/* OrderDetailsPart */}
        <div className="grid gap-4">
          <div className="grid gap-2">
            <div className="font-medium">Order Details</div>
            <ul className="grid gap-3">
              {orderDetails?.cartList && orderDetails?.cartList.length > 0
                ? orderDetails.cartList.map((detailsItem) => (
                    <li className="grid grid-cols-3 border-black border-2 rounded-lg p-2">
                      <span className="font-bold">
                        Title: {detailsItem?.title}
                      </span>
                      <span className="font-bold">
                        Quantity: {detailsItem?.quantity}
                      </span>
                      <span className="font-bold">
                        Price: ${detailsItem?.price}
                      </span>
                    </li>
                  ))
                : null}
            </ul>
          </div>
        </div>

        {/* addressPart */}
        <div className="grid gap-5">
          <div className="grid gap-4">
            <div className="font-medium">Shipping Info</div>
            <div className="grid gap-0.5 text-muted-foreground">
              <span>{user.username}</span>
              <span>{orderDetails?.addressInfo?.address}</span>
              <span>{orderDetails?.addressInfo?.city}</span>
              <span>{orderDetails?.addressInfo?.pincode}</span>
              <span>{orderDetails?.addressInfo?.phoneNo}</span>
              <span>{orderDetails?.addressInfo?.country}</span>
              <span>{orderDetails?.addressInfo?.landmark}</span>
            </div>
          </div>
        </div>
      </div>
    </DialogContent>
  );
};

export default ShoppingOrderDetails;
