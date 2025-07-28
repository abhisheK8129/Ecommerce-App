import ProductDetailsDialog from "@/components/Shopping-view-component/Product-Details";
import ShoppingProductTile from "@/components/Shopping-view-component/Product-tile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  toAddTheItemsIntoCart,
  toFetchTheItemsFromCart,
} from "@/Store/shopping/Cart-slice";
import { toGetTheProductDetails } from "@/Store/shopping/product-slice";
import {
  resetSearchResults,
  toGetTheSearchResult,
} from "@/Store/shopping/Search-slice";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";

const SearchProducts = () => {
  const [keyword, setKeyword] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const { cartList } = useSelector((state) => state.shopCart);
  const dispatch = useDispatch();
  const { searchResults } = useSelector((state) => state.shoppingSearchSlice);
  const { user } = useSelector((state) => state.auth);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const { detailsOfProducts } = useSelector((state) => state.shopProduct);



  useEffect(() => {
    if (keyword && keyword.trim() !== "" && keyword.trim().length > 1) {
      setTimeout(() => {
        setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
        dispatch(toGetTheSearchResult(keyword));
        // searchParams.set('keyword',keyword)
        // setSearchParams(searchParams)
      }, 1000);
    } else {
      setSearchParams(new URLSearchParams(`?keyword=${keyword}`));
      dispatch(resetSearchResults());
    }
  }, [keyword]);

  useEffect(() => {
      if (detailsOfProducts !== null) {
        setOpenDetailsDialog(true);
      }
    }, [detailsOfProducts]);
  

  function handleAddToCart(getCurrentProductId, getTotalStock) {
    let getCartList = cartList.items || [];

    if (getCartList.length) {
      const indexOfCurrentCartList = getCartList.findIndex(
        (item) => item.productId === getCurrentProductId
      );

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

    dispatch(
      toAddTheItemsIntoCart({
        userId: user?.id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(toFetchTheItemsFromCart(user?.id));
        toast("Product Added Successfully");
      }
    });
  }

   function toHandleTheProductDetails(getProductId) {
      dispatch(toGetTheProductDetails(getProductId));
    }

  return (
    <div className="container mx-auto md:px-6 px-4 py-8">
      <div className="flex  justify-center">
        <div className="w-[500px] flex items-center h-[38px]">
          <Input
            value={keyword}
            name="keyword"
            onChange={(event) => setKeyword(event.target.value)}
            className="px-5 py-2"
            placeholder="Search Products..."
          />
        </div>
      </div>
      {!searchResults.length ? (
        <h1 className="text-2xl font-bold ">No Result found</h1>
      ) : null}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {searchResults.map((searchItems) => (
          <ShoppingProductTile
            product={searchItems}
            handleAddToCart={handleAddToCart}
            toHandleTheProductDetails={toHandleTheProductDetails}
          />
        ))}
      </div>
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        detailsOfProducts={detailsOfProducts}
      />
    </div>
  );
};

export default SearchProducts;
