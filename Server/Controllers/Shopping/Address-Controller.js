const Address = require("../../Models/Address");

const addTheAddress = async (req, res) => {
  try {
    const { userId, address, city, pincode, phoneNo, country, landmark } =
      req.body;
    if (
      !userId ||
      !address ||
      !city ||
      !pincode ||
      !phoneNo ||
      !country ||
      !landmark
    ) {
      return res.status(404).json({
        success: false,
        message: "invalid details",
      });
    }
    const newlyCreatedAddress = new Address({
      userId,
      address,
      city,
      pincode,
      phoneNo,
      country,
      landmark,
    });
    await newlyCreatedAddress.save();

    res.status(201).json({
      success: true,
      data: newlyCreatedAddress,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Got an error",
    });
  }
};

const fetchTheAddress = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId required",
      });
    }

    const listOfAddress = await Address.find({ userId });

    res.status(200).json({
      success: true,
      data: listOfAddress,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Got an error",
    });
  }
};

const editTheAddress = async (req, res) => {
  try {
    const { userId, addressId } = req.params;
    const formData = req.body;

    if (!userId || !addressId) {
      res.status(400).json({
        success: false,
        message: "addressId and userId required",
      });
    }

    const editAddress = await Address.findOneAndUpdate(
      { userId, _id: addressId },
      formData,
      { new: true }
    );

    if (!editAddress) {
    return res.status(404).json({
        success: false,
        message: "address not found",
      });
    }

     res.status(200).json({
      success: true,
      data: editAddress,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Got an error",
    });
  }
};

const deleteTheAddress = async (req, res) => {
  try {
    const { userId, addressId } = req.params;

    if (!userId || !addressId) {
      return res.status(400).json({
        success: false,
        message: "Invalid details",
      });
    }

    const deleteAddress = await Address.findOneAndDelete({
      userId,
      _id: addressId,
    });

    if(!deleteAddress){
      return res.status(404).json({
        success: false,
        message: "address not found",
      });
    }

    res.status(200).json({
      success: true,
      message: 'address deleted successfully'
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Got an error",
    });
  }
};

module.exports = {
  addTheAddress,
  fetchTheAddress,
  editTheAddress,
  deleteTheAddress,
};
