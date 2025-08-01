import { Route, Routes } from "react-router-dom";
import AuthLayout from "./components/Auth/layout";
import Register from "./Pages/pageAuth/Register";
import Login from "./Pages/pageAuth/Login";
import Adminlayout from "./components/Admin-view-component/Adminlayout";
import AdminDashboard from "./Pages/Admin-view/Dashboard";
import AdminProducts from "./Pages/Admin-view/Products";
import AdminOrderPage from "./Pages/Admin-view/Orders";
import Features from "./Pages/Admin-view/Features";
import ShoppingPageLayout from "./components/Shopping-view-component/ShoppingLayout";
import ShoppingHomePage from "./Pages/Shopping-view/home";
import ShoppingList from "./Pages/Shopping-view/listing";
import ShoppingCheckoutPage from "./Pages/Shopping-view/checkout";
import ShoppingAccount from "./Pages/Shopping-view/account";
import NotFound from "./Pages/Not-available";
import CheckAuth from "./components/common/check-auth";
import UnauthorizedPage from "./Pages/Unauth-Page";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { checkAuth } from "./Store/auth-slice";
import PaypalReturnPage from "./Pages/Shopping-view/paypal-return";
import PaymentSuccessPage from "./Pages/Shopping-view/payment-success";
import SearchProducts from "./Pages/Shopping-view/search";

function App() {
  // get the user, isAuthenticated  and isLoading from the authSlice
  const { user, isAuthenticated, isLoading } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();

  // use the useEffect to dispatch the checkAuth
  useEffect(() => {
    const token = JSON.parse(sessionStorage.getItem('token'))
    dispatch(checkAuth(token));
  }, [dispatch]);

  // if it still loading do this
  if (isLoading) return <div>...Loading</div>;

  return (
    <div className="flex flex-col overflow-hidden bg-white">
      <Routes>
        <Route  
        path="/"
        element={
            <CheckAuth userName={user} isUserAuthenticated={isAuthenticated}>
            </CheckAuth>
          }
        
        />
        <Route
          path="/auth"
          element={
            <CheckAuth userName={user} isUserAuthenticated={isAuthenticated}>
              <AuthLayout></AuthLayout>
            </CheckAuth>
          }
        >
          <Route path="login" element={<Login></Login>}></Route>
          <Route path="register" element={<Register></Register>}></Route>
        </Route>
        <Route path="/admin" 
        element={
            <CheckAuth userName={user} isUserAuthenticated={isAuthenticated}>
              <Adminlayout></Adminlayout>
            </CheckAuth>
          }
        >
          <Route path="dashboard" element={<AdminDashboard></AdminDashboard>}></Route>
          <Route path="products" element={<AdminProducts></AdminProducts>}></Route>
          <Route path="orders" element={<AdminOrderPage></AdminOrderPage>}></Route>
          <Route path="features" element={<Features></Features>}></Route>
        </Route>

        <Route
          path="/shopping"
          element={
            <CheckAuth userName={user} isUserAuthenticated={isAuthenticated}>
              <ShoppingPageLayout></ShoppingPageLayout>
            </CheckAuth>
          }
        >
          <Route
            path="home"
            element={<ShoppingHomePage></ShoppingHomePage>}
          ></Route>
          <Route path="listing" element={<ShoppingList></ShoppingList>}></Route>
          <Route path="checkout" element={<ShoppingCheckoutPage></ShoppingCheckoutPage>}></Route>
          <Route path="account" element={<ShoppingAccount></ShoppingAccount>}></Route>
          <Route path="paypal-return" element={<PaypalReturnPage/>}></Route>
          <Route path="payment-successful" element={<PaymentSuccessPage/>}></Route>
          <Route path="search" element={<SearchProducts/>}></Route>
        </Route>
        <Route path="*" element={<NotFound></NotFound>}></Route>
        <Route
          path="/unauthorized-page"
          element={
            <CheckAuth userName={user} isUserAuthenticated={isAuthenticated}>
              <UnauthorizedPage></UnauthorizedPage>
            </CheckAuth>
          }
        ></Route>
      </Routes>
    </div>
  );
}

export default App;
