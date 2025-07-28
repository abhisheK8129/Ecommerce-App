const { ImageUploadingUtility } = require("../../helpers/cloudinary");
const Product = require("../../Models/Products");

const handleImageUploading = async (req, res) => {
  try {
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    const url = "data:" + req.file.mimetype + ";base64," + b64;
    const result = await ImageUploadingUtility(url);

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error Occured",
    });
  }
};

// to add a new Product
const addProduct = async (req, res) => {
  try {
    const {
      image,
      title,
      description,
      category,
      brand,
      price,
      salePrice,
      totalStock,
    } = req.body;

    const newlyCreatedProducts = new Product({
      image,
      title,
      description,
      category,
      brand,
      price,
      salePrice,
      totalStock,
    });

    await newlyCreatedProducts.save()

     res.status(201).json({
      success: true,
      data: newlyCreatedProducts,
     })
  } 
  catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error Occured",
    });
  }
};
 
// to fetch the productlist
const fetchTheProduct = async (req, res) => {
  try {
    const listOfProducts = await Product.find({})
    res.status(200).json({
        success: true,
        data: listOfProducts
    })
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error Occured",
    });
  }
};

// to edit the product
const editTheProduct = async (req, res) => {
  try {
    const {id} = req.params
     const {
      image,
      title,
      description,
      category,
      brand,
      price,
      salePrice,
      totalStock,
    } = req.body; 


    let findProduct = await Product.findById(id)

    if(!findProduct){
      return res.status(404).json({
        success: false, 
        message: 'No Product Found'
      })
    }

    findProduct.title = title || findProduct.title
    findProduct.description = description || findProduct.description
    findProduct.category = category || findProduct.category
    findProduct.brand = brand || findProduct.brand
    findProduct.price = price === "" ? 0: price || findProduct.price
    findProduct.salePrice = salePrice === "" ? 0 :  salePrice || findProduct.salePrice
    findProduct.totalStock = totalStock || findProduct.totalStock 
    findProduct.image = image || findProduct.image

    await findProduct.save()

    res.status(200).json({
       success: true,
       data:findProduct,
    })
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error Occured",
    });
  }
};


// to delete the product
const deleteTheProduct = async (req, res) => {
  try {
    const {id}  = req.params
    const product = await Product.findByIdAndDelete(id)
    if(!product){
      return res.status(400).json({
        success:false,
        message: 'Product not found'
       })
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    })


  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error Occured",
    });
  }
};

module.exports = {
  handleImageUploading,
  addProduct,
  editTheProduct,
  fetchTheProduct,
  deleteTheProduct,
};
