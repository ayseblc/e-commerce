
import { Switch, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ShopPage from "../pages/ShopPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import ShoppingCartPage from "../pages/ShoppingCartPage";
import CreateOrderPage from "../pages/CreateOrderPage";

import ContactPage from "../pages/ContactPage";
import TeamPage from "../pages/TeamPage";
import AboutPage from "../pages/AboutPage";
import SignupPage from "../pages/SignupPage";
import LoginPage from "../pages/LoginPage";

import ProtectedRoute from "../components/ProtectedRoute";

function PageContent() {
  return (
    <Switch>
      {/* Home */}
      <Route exact path="/" component={HomePage} />

      {/* Shopping Cart */}
      <Route
        exact
        path="/cart"
        component={ShoppingCartPage}
      />

      {/* Create Order - Protected Route */}
      <ProtectedRoute
        exact
        path="/create-order"
        component={CreateOrderPage}
      />

      {/* Product Detail Page */}
      <Route
        exact
        path="/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId"
        component={ProductDetailPage}
      />

      {/* Shop with Category */}
      <Route
        exact
        path="/shop/:gender/:categoryName/:categoryId"
        component={ShopPage}
      />

      {/* General Shop */}
      <Route
        exact
        path="/shop"
        component={ShopPage}
      />

      {/* Other Pages */}
      <Route
        exact
        path="/contact"
        component={ContactPage}
      />

      <Route
        exact
        path="/team"
        component={TeamPage}
      />

      <Route
        exact
        path="/about"
        component={AboutPage}
      />

      <Route
        exact
        path="/signup"
        component={SignupPage}
      />

      <Route
        exact
        path="/login"
        component={LoginPage}
      />
    </Switch>
  );
}

export default PageContent;
