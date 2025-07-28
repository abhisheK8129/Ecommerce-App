import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import CommonForm from "../common/form";
import { addressFormDetails } from "@/config";
import { useDispatch, useSelector } from "react-redux";
import {
  addTheAddress,
  deleteTheAddress,
  editTheAddress,
  fetchTheAddress,
} from "@/Store/shopping/Address-slice";
import AddressCard from "./Address-Card";
import { toast } from "sonner";

const initialAddressFormData = {
  address: "",
  city: "",
  pincode: "",
  phoneNo: "",
  country: "",
  landmark: "",
};

const CustomerAddress = ({setCurrentSelectedAddress, selectedId}) => {
  const [formData, setFormData] = useState(initialAddressFormData);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { addressList } = useSelector((state) => state.addressSlice);
  const [currentAddressEditedId, setCurrentAddressEditedId] = useState(null);
  
  useEffect(() => {
    dispatch(fetchTheAddress(user?.id));
  }, [dispatch]);

  function handleAddress(event) {
    event.preventDefault();


    if(addressList.length >= 6 && currentAddressEditedId === null){
      setFormData(initialAddressFormData)
      toast('You can only enter maximum 6 address',{
        style:{
          background: "red",
          color: "white"
        }
      })
      return

    }

    currentAddressEditedId !== null
      ? dispatch(
          editTheAddress({
            userId: user?.id,
            addressId: currentAddressEditedId,
            formData,
          })
        ).then((data) => {
          if (data?.payload?.success) {
            dispatch(fetchTheAddress(user?.id));
            setCurrentAddressEditedId(null)
            setFormData(initialAddressFormData)
            toast('Address Updated Successfully')
          }
        })
      : dispatch(addTheAddress({ ...formData, userId: user?.id })).then(
          (data) => {
            if (data?.payload?.success) {
              dispatch(fetchTheAddress(user?.id));
              setFormData(initialAddressFormData);
              toast('Address Added Successfully',{
                style:{
                  backgroundColor: 'maroon',
                  color:'white'
                }
              })
            }
          }
        );
  }

  function handleDeleteAddress(getCurrentAddress) {
    dispatch(
      deleteTheAddress({ userId: user?.id, addressId: getCurrentAddress._id })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchTheAddress(user?.id));
        toast("Address Deleted Successfully",{
          style:{
            background: 'green',
            color: 'white'
          }
        });
      }
    });
  }


  function isFormValid() {
    return Object.keys(formData)
      .map((key) => formData[key].trim() !== "")
      .every((item) => item);
  }

  function handleEditAddress(getCurrentAddress) {
    setCurrentAddressEditedId(getCurrentAddress?._id);
    setFormData({
      ...formData,
      address: getCurrentAddress?.address,
      city: getCurrentAddress?.city,
      pincode: getCurrentAddress?.pincode,
      phoneNo: getCurrentAddress?.phoneNo,
      country: getCurrentAddress?.country,
      landmark: getCurrentAddress?.landmark,
    });
  }

  return (
    <Card>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 p-4">
        {addressList && addressList.length > 0
          ? addressList.map((singleAddress) => (
              <AddressCard
              setCurrentSelectedAddress={setCurrentSelectedAddress}
                handleDeleteAddress={handleDeleteAddress}
                handleEditAddress={handleEditAddress}
                addressInfo={singleAddress}
                selectedId={selectedId}
              />
            ))
          : null
          }
          
      </div>
      <CardHeader>
        <CardTitle>
          {currentAddressEditedId !== null
            ? "Edit The Address"
            : "Add The Address"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CommonForm
          formControls={addressFormDetails}
          formData={formData}
          setTheFormData={setFormData}
          buttonText={currentAddressEditedId !== null ? "Edit" : "Add"}
          onSubmit={handleAddress}
          btnIsDisabled={!isFormValid()}
        />
      </CardContent>
    </Card>
  );
};



export default CustomerAddress;
