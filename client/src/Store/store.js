import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Store/auth-slice/index.js";
import adminProductSlice from "../Store/admin/Products-slice";
import shoppingProductSlice from "../Store/shopping/product-slice";
import shoppingCartSlice from "../Store/shopping/Cart-slice";
import  theAddressSlice from '../Store/shopping/Address-slice/index.js'
import shoppingOrderSlice from '../Store/shopping/Order-slice/index.js'
import adminOrderSlice from '../Store/admin/Orders-Slice/index.js'
import searchSlice from '../Store/shopping/Search-slice/index.js'
import shopReviewSlice from '../Store/shopping/Review-slice/index.js'
import commonFeatureSlice from '../Store/common-slice/index.js'


const store = configureStore({
  reducer: {
    auth: authReducer,

    adminProducts: adminProductSlice,
    adminOrders: adminOrderSlice,
    
    shopProduct: shoppingProductSlice,
    shopCart: shoppingCartSlice,
    addressSlice: theAddressSlice,
    ShoppingOrder: shoppingOrderSlice,
    shoppingSearchSlice: searchSlice,
    reviewSlice: shopReviewSlice,
    featureSlice: commonFeatureSlice

  }
});

export default store;
