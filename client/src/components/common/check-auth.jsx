import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const CheckAuth = ({ isUserAuthenticated, userName, children }) => {
  const location = useLocation(); // this will tell location of the routes

  if (location.pathname === "/") {
    if (!isUserAuthenticated) {
      return <Navigate to="/auth/login"></Navigate>;
    } else {
      if (userName?.role === "admin") {
        return <Navigate to="/admin/dashboard"></Navigate>;
      }
      // if the user is not admin and is authenticated then take the user back to the shopping route
      else {
        return <Navigate to="/shopping/home"></Navigate>;
      }
    }
  }

  // when user is not authenticated and user is not on the login or register location, then user will be direct back to the login or register route
  if (
    !isUserAuthenticated &&
    !(
      location.pathname.includes("/login") ||
      location.pathname.includes("/register")
    )
  ) {
    return <Navigate to="/auth/login"></Navigate>;
  }

  // if the user is authenticated and location of the route is on login or register
  if (
    isUserAuthenticated &&
    (location.pathname.includes("/login") ||
      location.pathname.includes("/register"))
  ) {
    // if the user is admin then take the user back to the admin/dashboard page
    if (userName?.role === "admin") {
      return <Navigate to="/admin/dashboard"></Navigate>;
    }
    // if the user is not admin and is authenticated then take the user back to the shopping route
    else {
      return <Navigate to="/shopping/home"></Navigate>;
    }
  }

  // if the  user is authenticated and user is not admin but the location of the route is on admin the take the user back to the unauthorized page

  if (
    isUserAuthenticated &&
    userName?.role !== "admin" &&
    location.pathname.includes("admin")
  ) {
    return <Navigate to="/unauthorized-page"></Navigate>;
  }

  // if the user is authenticated and user is admin, but the location of the route is on shopping then return the user to admin/ dashboard page

  if (
    isUserAuthenticated &&
    userName?.role === "admin" &&
    location.pathname.includes("shopping")
  ) {
    return <Navigate to="/admin/dashboard"></Navigate>;
  }

  // else if any condition is not matching then return to the children
  else {
    return <>{children}</>;
  }
};

export default CheckAuth;
