import React, { useEffect, useState } from "react";
import bannerOne from "../../assets/Banner-img-1.jpeg";
import bannerSecond from "../../assets/Banner-img-2.jpeg";
import bannerThird from "../../assets/Banner-img-3.jpeg";
import nikeIcon from "../../assets/BrandIcons/nike.png";
import adidasIcon from "../../assets/BrandIcons/adidas.png";
import pumaIcon from "../../assets/BrandIcons/puma.png";
import levisIcon from "../../assets/BrandIcons/Levis.png";
import zaraIcon from "../../assets/BrandIcons/zara.png";
import hmIcon from "../../assets/BrandIcons/h&m.png";
import jblIcon from "../../assets/BrandIcons/jbl.png";
import hpIcon from "../../assets/BrandIcons/hp.png";

import { Button } from "@/components/ui/button";
import {
  BabyIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloudLightning,
  Footprints,
  ShirtIcon,
  WatchIcon,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useDispatch, useSelector } from "react-redux";
import {
  toGetTheFilteredProducts,
  toGetTheProductDetails,
} from "@/Store/shopping/product-slice";
import ShoppingProductTile from "../../components/Shopping-view-component/Product-tile";
import { useNavigate } from "react-router-dom";
import {
  toAddTheItemsIntoCart,
  toFetchTheItemsFromCart,
} from "@/Store/shopping/Cart-slice";
import { toast } from "sonner";
import ProductDetailsDialog from "@/components/Shopping-view-component/Product-Details";
import { getFeatureImages } from "@/Store/common-slice";

const categoriesWithIcon = [
  { id: "men", label: "Men", icon: ShirtIcon },
  { id: "women", label: "Women", icon: CloudLightning },
  { id: "kids", label: "Kids", icon: BabyIcon },
  { id: "accessories", label: "Accessories", icon: WatchIcon },
  { id: "footwear", label: "Footwear", icon: Footprints },
  { id: "electronics", label: "Electronics", icon: Zap },
];

const BrandsWithIcon = [
  { id: "nike", label: "Nike", icon: nikeIcon },
  { id: "adidas", label: "Adidas", icon: adidasIcon },
  { id: "puma", label: "Puma", icon: pumaIcon },
  { id: "levi", label: "Levi's", icon: levisIcon },
  { id: "zara", label: "Zara", icon: zaraIcon },
  { id: "h&m", label: "H&M", icon: hmIcon },
  { id: "jbl", label: "JBL", icon: jblIcon },
  { id: "hp", label: "HP", icon: hpIcon },
];

const ShoppingHomePage = () => {
  const dispatch = useDispatch();
  const [currentSlide, setCurrentSlide] = useState(0);
  const { shoppingListProducts, detailsOfProducts } = useSelector(
    (state) => state.shopProduct
  );
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const { featureImageList } = useSelector((state) => state.featureSlice);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % featureImageList.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [featureImageList]);

  useEffect(()=>{
    dispatch(getFeatureImages())
     
  },[dispatch])

  useEffect(() => {
    dispatch(
      toGetTheFilteredProducts({
        filterParams: {},
        sortParams: "price-lowToHigh",
      })
    );
  }, [dispatch]);

  useEffect(() => {
    if (detailsOfProducts !== null) {
      setOpenDetailsDialog(true);
    }
  }, [detailsOfProducts]);

  function handleNavigationTolistingPage(getCurrentItem, section) {
    sessionStorage.removeItem("filters");
    const currentFilter = {
      [section]: [getCurrentItem.id],
    };
    sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    navigate("/shopping/listing");
  }

  function toHandleTheProductDetails(getProductId) {
    dispatch(toGetTheProductDetails(getProductId));
  }

  function handleAddToCart(getProductId) {
    dispatch(
      toAddTheItemsIntoCart({
        userId: user?.id,
        productId: getProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(toFetchTheItemsFromCart(user?.id));
        toast("Product Added Successfully");
      }
    });
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative w-full h-[600px] overflow-hidden">
        {featureImageList && featureImageList.length > 0 ? featureImageList.map((slide, index) => (
          <img
            key={index}
            src={slide?.image}
            className={`${
              index === currentSlide ? "opacity-100" : "opacity-0"
            } absolute top-0 left-0 w-full h-full object-cover`}
          />
        )): null}
        <Button
          size="icon"
          onClick={() =>
            setCurrentSlide(
              (prevSlide) => (prevSlide - 1 + featureImageList.length) % featureImageList.length
            )
          }
          className="absolute top-1/2 left-4 cursor-pointer transform -translate-y-1 bg-white/80"
          variant="outline"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </Button>
        <Button
          size="icon"
          onClick={() =>
            setCurrentSlide((prevSlide) => (prevSlide + 1) % featureImageList.length)
          }
          className="absolute top-1/2 right-4 cursor-pointer transform -translate-y-1 bg-white/80"
          variant="outline"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </Button>
      </div>

      {/* Shop  By Category */}
      <section className="py-12  bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Shop By Category
          </h2>
        </div>
        <div className="grid grid-cols-2 px-4 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoriesWithIcon.map((categoryItem) => (
            <Card
              onClick={() =>
                handleNavigationTolistingPage(categoryItem, "category")
              }
              className="cursor-pointer hover:shadow-lg transition-shadow"
            >
              <CardContent className="flex flex-col items-center justify-center p-6">
                <categoryItem.icon className="w-12 h-12 mb-4 text-primary" />
                <span className="font-bold">{categoryItem.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Shop By Brand */}
      <section className="py-12  bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Shop By Brand</h2>
        </div>
        <div className="grid grid-cols-2 px-4 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {BrandsWithIcon.map((BrandItem) => (
            <Card
              onClick={() => handleNavigationTolistingPage(BrandItem, "brand")}
              className="cursor-pointer hover:shadow-lg transition-shadow"
            >
              <CardContent className="flex flex-col items-center justify-center p-6">
                <img src={BrandItem.icon} />
                <span className="font-medium">{BrandItem.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Prodcuts */}
      <section className="py-12  bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Feature Products
          </h2>
          <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {shoppingListProducts && shoppingListProducts.length > 0
              ? shoppingListProducts.map((productItems) => (
                  <ShoppingProductTile
                    product={productItems}
                    toHandleTheProductDetails={toHandleTheProductDetails}
                    handleAddToCart={handleAddToCart}
                  />
                ))
              : null}
          </div>
        </div>
      </section>
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        detailsOfProducts={detailsOfProducts}
      />
    </div>
  );
};

export default ShoppingHomePage;
