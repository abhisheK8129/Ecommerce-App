const Product = require("../../Models/Products");

const getTheFilteredProducts = async (req, res) => {
  try {
    const {
      category = [],
      brand = [],
      price = [],
      sortBy = "price-lowToHigh",
    } = req.query;

    let filters = {};

    if (category.length) {
      filters.category = { $in: category.split(",") };
    }

    if (brand.length) {
      filters.brand = { $in: brand.split(",") };
    }
    
    const priceRanges = {
      "1$to100$": { $gte: 1, $lte: 100 },
      "100$to200$": { $gte: 100, $lte: 200 },
      "200$to300$": { $gte: 200, $lte: 300 },
      "300$to400$": { $gte: 300, $lte: 400 },
      "400$to1000$": { $gte: 400, $lte: 1000},
    };

    if (price.length) {
      const selectedPrices = price.split(",");
      filters.$or = selectedPrices.map((key) => ({
        price: priceRanges[key],
      }));
    }

    let sort = {};

    switch (sortBy) {
      case "price-lowToHigh":
        sort.price = 1;
        break;

      case "price-highToLow":
        sort.price = -1;
        break;

      case "title-a-z":
        sort.title = 1;
        break;

      case "title-z-a":
        sort.title = -1;
        break;

      default:
        sort.price = 1;
        break;
    }

    const products = await Product.find(filters).sort(sort);
    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (e) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "some error occured",
    });
  }
};

const productsDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "product is not found",
      });
    } 
    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (e) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "some error occured",
    });
  }
};


module.exports = { getTheFilteredProducts, productsDetails };
