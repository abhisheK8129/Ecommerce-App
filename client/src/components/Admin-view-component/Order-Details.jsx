import React, { useState } from "react";
import { DialogContent } from "../ui/dialog";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import CommonForm from "../common/form";
import { Badge } from "../ui/badge";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllTheOrdersForAdmin,
  getTheOrderDetailsForAdmin,
  updateOrder,
} from "@/Store/admin/Orders-Slice";
import { toast } from "sonner";

const initialFormData = {
  status: "",
};

const AdminOrderDetails = ({ orderDetails }) => {
  const [formData, setFormData] = useState(initialFormData);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  function handleUpdateStatus(event) {
    event.preventDefault();
    const { status } = formData;

    dispatch(updateOrder({ id: orderDetails?._id, orderStatus: status })).then(
      (data) => {
        if (data?.payload?.success) {
          dispatch(getTheOrderDetailsForAdmin(orderDetails?._id));
          dispatch(getAllTheOrdersForAdmin());
          setFormData(initialFormData);
          toast("Order status got updated");
        }
      }
    );
  }

  return (
    <DialogContent className="sm:max-w-[600px] h-full  overflow-scroll">
      <div className="grid gap-7 mt-6">
        {/* OrderPart */}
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
            <p className="font-bold">Order Date</p>
            <Label>{orderDetails?.totalAmount}</Label>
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

        {/* orderDetails Part */}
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

        {/* address Part */}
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

        <div>
          <CommonForm
            formControls={[
              {
                label: "Order Status",
                name: "status",
                componentType: "select",
                options: [
                  { id: "pending", label: "Pending" },
                  { id: "inProcess", label: "In Process" },
                  { id: "delivered", label: "Delievered" },
                  { id: "rejected", label: "Rejected" },
                  { id: "inShipping", label: "In Shipping" },
                ],
              },
            ]}
            formData={formData}
            setTheFormData={setFormData}
            buttonText={"Update Order Status"}
            onSubmit={handleUpdateStatus}
          />
        </div>
      </div>
    </DialogContent>
  );
};

export default AdminOrderDetails;
