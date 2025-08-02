import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice/index.js";
import adminProductSlice from "./admin/Products-slice/index.js";
import shoppingProductSlice from "./shopping/product-slice/index.js";
import shoppingCartSlice from "./shopping/Cart-slice/index.js";
import  theAddressSlice from './shopping/Address-slice/index.js'
import shoppingOrderSlice from './shopping/Order-slice/index.js'
import adminOrderSlice from './admin/Orders-Slice/index.js'
import searchSlice from './shopping/Search-slice/index.js'
import shopReviewSlice from './shopping/Review-slice/index.js'
import commonFeatureSlice from './common-slice/index.js'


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
