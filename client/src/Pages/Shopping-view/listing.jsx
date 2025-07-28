import FilterBasedOnProduct from "@/components/Shopping-view-component/filtering";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { sorting } from "@/config";
import {
  toGetTheFilteredProducts,
  toGetTheProductDetails,
} from "@/Store/shopping/product-slice";
import { ArrowUpDownIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ShoppingProductTile from "../../components/Shopping-view-component/Product-tile"
import { useSearchParams } from "react-router-dom";
import ProductDetailsDialog from "@/components/Shopping-view-component/product-details";
import {
  toAddTheItemsIntoCart,
  toDeleteTheCart,
  toFetchTheItemsFromCart,
} from "@/Store/shopping/Cart-slice";
import { toast } from "sonner";

const ShoppingList = () => {
  const dispatch = useDispatch();
  const { shoppingListProducts, detailsOfProducts } = useSelector(
    (state) => state.shopProduct
  );

  const {cartList}  = useSelector((state)=>state.shopCart)
  const { user } = useSelector((state) => state.auth);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  const categorySearchParam = searchParams.get('category')
  // Fetch the list of products
  useEffect(() => {
    if (filters !== null && sort !== null) {
      dispatch(
        toGetTheFilteredProducts({ filterParams: filters, sortParams: sort })
      );
    }
  }, [dispatch, sort, filters]);

  useEffect(() => {
    setSort("price-lowToHigh");
    setFilters(JSON.parse(sessionStorage.getItem("filters")) || {});
  }, [categorySearchParam]);

  useEffect(() => {
    if (filters && Object.keys(filters).length > 0) {
      const createQueryString = createSearchParamHelper(filters);
      setSearchParams(new URLSearchParams(createQueryString));
    }
  }, [filters]);

  useEffect(() => {
    if (detailsOfProducts !== null) {
      setOpenDetailsDialog(true);
    }
  }, [detailsOfProducts]);


  
  function handleSorting(value) {
    setSort(value);
  }

  function handleFilters(getSectionId, getCurrentOption) {
    let copyTheFilters = { ...filters };

    const indexOfCurrentSection =
      Object.keys(copyTheFilters).indexOf(getSectionId);

    if (indexOfCurrentSection === -1) {
      copyTheFilters = {
        ...copyTheFilters,
        [getSectionId]: [getCurrentOption],
      };
    } else {
      const indexOfCurrentOption =
        copyTheFilters[getSectionId].indexOf(getCurrentOption);
      if (indexOfCurrentOption === -1) {
        copyTheFilters[getSectionId].push(getCurrentOption);
      } else {
        copyTheFilters[getSectionId].splice(indexOfCurrentOption, 1);
      }
    }
    setFilters(copyTheFilters);
    sessionStorage.setItem("filters", JSON.stringify(copyTheFilters));
  }

  function createSearchParamHelper(filterParams) {
    const queryParams = [];

    for (const [key, value] of Object.entries(filterParams)) {
      if (Array.isArray(value) && value.length > 0) {
        const paramValue = value.join(",");

        queryParams.push(`${key}=${encodeURIComponent(paramValue)}`);
      }
    }
    return queryParams.join("&");
  }

  function toHandleTheProductDetails(getProductId) {
    dispatch(toGetTheProductDetails(getProductId));
  }

  function handleAddToCart(getCurrentProductId, getTotalStock) {

    let getCartList = cartList.items || [];

    if(getCartList.length){
      const indexOfCurrentCartList = getCartList.findIndex(item => item.productId === getCurrentProductId)

      if(indexOfCurrentCartList > -1){
        const getQuantity = getCartList[indexOfCurrentCartList].quantity
        if(getQuantity === getTotalStock){
          toast(`Product is out of stock`,{
            style:{
             backgroundColor: "#EA2F14 ",
              color: "white",
              border: "none",
            }
          })
          return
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

  console.log(shoppingListProducts,'shoppingListProducts');
  

  return (
    <div className="grid grid-cols-1  md:grid-cols-[250px_1fr] gap-6 p-4">
      <FilterBasedOnProduct filters={filters} handleFilters={handleFilters} />
      <div className="bg-bgCard p-4 w-full rounded-lg shadow-sm">
        <div className="p-4 border-b-2 border-black flex items-center justify-between ">
          <h2 className="text-lg font-extrabold">All Products</h2>
          <div className="flex gap-4 items-center">
            <span className="font-bold">{shoppingListProducts?.length}</span>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button
                  className="flex items-center gap-1 cursor-pointer"
                  variant="outline"
                  size="sm"
                >
                  <ArrowUpDownIcon className="h-4 w-4" />
                  <span>Sort By</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[250px]">
                <DropdownMenuRadioGroup
                  value={sort}
                  onValueChange={handleSorting}
                >
                  {sorting.map((itemsToSort) => (
                    <DropdownMenuRadioItem
                      value={itemsToSort.id}
                      key={itemsToSort.id}
                    >
                      {itemsToSort.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-1 text-center  md:grid-cols-2 lg:grid-cols-4 gap-3">
          {shoppingListProducts && shoppingListProducts.length > 0
            ? shoppingListProducts.map((items) => (
                <ShoppingProductTile
                  toHandleTheProductDetails={toHandleTheProductDetails}
                  product={items}
                  handleAddToCart={handleAddToCart}
                />
              ))
            : null}
        </div>
      </div>
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        detailsOfProducts={detailsOfProducts}
      />
    </div>
  );
};

export default ShoppingList;
