const Feature = require("../../Models/Feature");

const addFeatureImage = async (req, res) => {
  try {
    const { image } = req.body;
    const featureImages = new Feature({
      image,
    });

    await featureImages.save();

    res.status(201).json({
      success: true,
      data: featureImages,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "got some error",
    });
  }
};

const getFeatureImage = async (req, res) => {
  try {
    const images = await Feature.find({});
    res.status(200).json({
      success: true,
      data: images,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "got some error",
    });
  }
};

const deleteTheImages = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteTheImage = await Feature.findByIdAndDelete(id);

    if (!deleteTheImage) {
      return res.status(400).json({
        success: false,
        message: "Image not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Image deleted successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Error Occured",
    });
  }
};

module.exports = { addFeatureImage, getFeatureImage, deleteTheImages };
