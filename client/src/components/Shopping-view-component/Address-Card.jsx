import React from "react";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Label } from "../ui/label";
import { Button } from "../ui/button";

const AddressCard = ({
  addressInfo,
  handleDeleteAddress,
  handleEditAddress,
  setCurrentSelectedAddress,
  selectedId
}) => {
  return (
    <Card
      className={`bg-cyan-300  cursor-pointer ${selectedId?._id === addressInfo?._id ? "border-red-900 border-4 ": "" }`}
      onClick={
        setCurrentSelectedAddress
          ? () => setCurrentSelectedAddress(addressInfo)
          : null
      }
    >
      <CardContent className= {`grid gap-4`}>
        <Label className="font-light">
          <span className="font-bold">Address: </span> {addressInfo?.address}
        </Label>
        <Label className="font-light">
          <span className="font-bold">City: </span> {addressInfo?.city}
        </Label>
        <Label className="font-light">
          <span className="font-bold">Pincode: </span>
          {addressInfo?.pincode}
        </Label>
        <Label className="font-light">
          <span className="font-bold">Phone No: </span>
          {addressInfo?.phoneNo}
        </Label>
        <Label className="font-light">
          <span className="font-bold">Country: </span> {addressInfo?.country}
        </Label>
        <Label className="font-light">
          <span className="font-bold">Landmark: </span>
          {addressInfo?.landmark}
        </Label>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button onClick={() => handleEditAddress(addressInfo)}>Edit</Button>
        <Button onClick={() => handleDeleteAddress(addressInfo)}>Delete</Button>
      </CardFooter>
    </Card>
  );
};

export default AddressCard;
